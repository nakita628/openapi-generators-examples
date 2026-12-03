import { oc } from '@orpc/contract'
import * as z from 'zod'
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
    .input(z.object({ force: z.stringbool().default(false).exactOptional() }))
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
    .input(z.object({ query: z.string() }))
    .output(
      z.object({
        text: z.string().meta({ description: 'Model-ready rendering of the results' }),
        results: z.array(
          z.object({
            url: z.string(),
            title: z.string(),
            score: z.int(),
            snippets: z.array(z.string()),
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
    .input(z.object({ url: z.string(), section: z.string().exactOptional() }))
    .output(z.object({ text: z.string(), source_url: z.string() })),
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
      z.object({
        workspace: z.string(),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        workspace: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
        after: z.iso.datetime({ offset: true }).exactOptional(),
        username: z.string().exactOptional(),
        operation: z.string().exactOptional(),
        operations: z.string().exactOptional(),
        exclude_operations: z.string().exactOptional(),
        resource: z.string().exactOptional(),
        action_kind: z.enum(['Create', 'Update', 'Delete', 'Execute']).exactOptional(),
        before_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        before_id_timestamp: z.iso.datetime({ offset: true }).exactOptional(),
        all_workspaces: z.stringbool().exactOptional(),
        job_id: z.uuid().exactOptional(),
      }),
    )
    .output(z.array(AuditLogSchema)),
  getWWorkspaceTrashList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/trash/list',
      tags: ['trash'],
      summary: 'list the workspace trashbin (requires admin privilege)',
      successDescription: 'the trashed items, most recently deleted first',
    })
    .input(
      z.object({
        workspace: z.string(),
        item_kind: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(TrashItemSchema)),
  getWWorkspaceTrashGetId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/trash/get/{id}',
      tags: ['trash'],
      summary: 'get a trashed item with the data it was deleted with (requires admin privilege)',
      successDescription: 'the trashed item',
    })
    .input(
      z.object({
        workspace: z.string(),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        workspace: z.string(),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        workspace: z.string(),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
    .input(z.object({ workspace: z.string() })),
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
    .input(z.object({ email: z.string(), password: z.string() }))
    .output(z.object({ secret: z.string(), otpauth_url: z.string() })),
  postAuthLoginTotpEnable: oc
    .route({
      method: 'POST',
      path: '/auth/login/totp/enable',
      tags: ['user'],
      summary: 'turn on the second factor started by loginTotpSetup and log in',
      successDescription:
        'Two-factor authentication is on and the session cookie is set. Returns the recovery codes, shown only once.\n',
    })
    .input(z.object({ email: z.string(), password: z.string(), code: z.string() }))
    .output(z.object({ recovery_codes: z.array(z.string()) })),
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
    .output(z.boolean()),
  getAuthIsPasswordLoginDisabled: oc
    .route({
      method: 'GET',
      path: '/auth/is_password_login_disabled',
      tags: ['user'],
      summary: 'check if password login is disabled instance-wide',
      successDescription: 'returns true if password login is disabled',
    })
    .output(z.boolean()),
  postAuthRequestPasswordReset: oc
    .route({
      method: 'POST',
      path: '/auth/request_password_reset',
      tags: ['user'],
      summary: 'request password reset email',
      successDescription: 'password reset email sent (if user exists)',
    })
    .input(z.object({ email: z.email() }))
    .output(PasswordResetResponseSchema),
  getAuthLoginLinkToken: oc
    .route({
      method: 'GET',
      path: '/auth/login_link/{token}',
      tags: ['user'],
      summary: 'consume a single-use login link, set the session cookie and redirect',
    })
    .input(z.object({ token: z.string(), rd: z.string().exactOptional() })),
  postAuthResetPassword: oc
    .route({
      method: 'POST',
      path: '/auth/reset_password',
      tags: ['user'],
      summary: 'reset password using token',
      successDescription: 'password reset successfully',
    })
    .input(z.object({ token: z.string(), new_password: z.string() }))
    .output(PasswordResetResponseSchema),
  getWWorkspaceUsersGetUsername: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/users/get/{username}',
      tags: ['user', 'admin'],
      summary: 'get user (require admin privilege)',
      successDescription: 'user created',
    })
    .input(z.object({ workspace: z.string(), username: z.string() }))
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
      z.object({
        workspace: z.string(),
        username: z.string(),
        is_admin: z.boolean().exactOptional(),
        operator: z
          .boolean()
          .meta({
            description:
              'Legacy role selector, true for the `operator` role and false for `developer`.',
          })
          .exactOptional(),
        role: z
          .string()
          .meta({
            description:
              "The member's workspace role, one of the workspace's roles. Wins over `operator`.",
          })
          .exactOptional(),
        disabled: z.boolean().exactOptional(),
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
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean()),
  postUsersSetpassword: oc
    .route({
      method: 'POST',
      path: '/users/setpassword',
      tags: ['user'],
      summary: 'set password',
      successDescription: 'password set',
    })
    .input(z.object({ password: z.string() })),
  getUsersTotp: oc
    .route({
      method: 'GET',
      path: '/users/totp',
      tags: ['user'],
      summary: 'get whether two-factor authentication is enabled for the current user',
      successDescription: 'two-factor status',
    })
    .output(
      z.object({
        enabled: z.boolean(),
        required: z
          .boolean()
          .meta({
            description:
              'whether the instance requires two-factor authentication for password logins',
          }),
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
    .input(z.object({ password: z.string() }))
    .output(z.object({ secret: z.string(), otpauth_url: z.string() })),
  postUsersTotpEnable: oc
    .route({
      method: 'POST',
      path: '/users/totp/enable',
      tags: ['user'],
      summary: 'enable two-factor authentication with a code from the secret generated by setup',
      successDescription: 'two-factor authentication enabled, with its recovery codes',
    })
    .input(z.object({ code: z.string() }))
    .output(
      z.object({
        recovery_codes: z
          .array(z.string())
          .meta({
            description:
              'single-use codes accepted in place of an authenticator code, shown only once',
          }),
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
    .input(z.object({ code: z.string() }))
    .output(
      z.object({
        recovery_codes: z
          .array(z.string())
          .meta({
            description:
              'single-use codes accepted in place of an authenticator code, shown only once',
          }),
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
    .input(z.object({ code: z.string() })),
  postUsersTotpResetUser: oc
    .route({
      method: 'POST',
      path: '/users/totp/reset/{user}',
      tags: ['user'],
      summary: 'remove the two-factor authentication of a user (require super admin)',
      successDescription: 'two-factor authentication removed',
    })
    .input(z.object({ user: z.string() })),
  getUsersTotpEnabled: oc
    .route({
      method: 'GET',
      path: '/users/totp/enabled',
      tags: ['user'],
      summary: 'list the users who have two-factor authentication (require super admin)',
      successDescription: 'the emails of the users with two-factor authentication on',
    })
    .output(
      z.object({
        required: z
          .boolean()
          .meta({
            description:
              'whether the instance requires two-factor authentication for password logins',
          }),
        users: z.array(z.string()),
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
    .input(z.object({ user: z.string(), password: z.string() })),
  postUsersSetLoginTypeUser: oc
    .route({
      method: 'POST',
      path: '/users/set_login_type/{user}',
      tags: ['user'],
      summary: 'set login type for a specific user (require super admin)',
      successDescription: 'login type set',
    })
    .input(z.object({ user: z.string(), login_type: z.string() })),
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
      z.object({
        email: z.string(),
        password: z.string().exactOptional(),
        super_admin: z.boolean(),
        name: z.string().exactOptional(),
        company: z.string().exactOptional(),
        skip_email: z
          .boolean()
          .meta({ description: 'Skip sending email notifications to the user' })
          .exactOptional(),
        login_type: z
          .string()
          .meta({
            description:
              'password (default, requires `password`), pending_oauth (no credential until the first OAuth login proving the address adopts the account), or a configured OAuth login client key',
          })
          .exactOptional(),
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
      z.object({
        email: z.string(),
        is_super_admin: z.boolean().exactOptional(),
        is_devops: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        disabled: z.boolean().exactOptional(),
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
    .input(z.object({ email: z.string() }))
    .output(
      z.object({
        username: z.string(),
        workspace_usernames: z.array(z.object({ workspace_id: z.string(), username: z.string() })),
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
    .input(z.object({ email: z.string(), new_username: z.string() })),
  postUsersChangeEmailEmail: oc
    .route({
      method: 'POST',
      path: '/users/change_email/{email}',
      tags: ['user'],
      summary: 'global change user email (require super admin)',
      successDescription: 'user email changed',
    })
    .input(z.object({ email: z.string(), new_email: z.string() })),
  deleteUsersDeleteEmail: oc
    .route({
      method: 'DELETE',
      path: '/users/delete/{email}',
      tags: ['user'],
      summary: 'global delete user (require super admin)',
      successDescription: 'user deleted',
    })
    .input(z.object({ email: z.string() })),
  postUsersOverwrite: oc
    .route({
      method: 'POST',
      path: '/users/overwrite',
      tags: ['user'],
      summary: 'global overwrite users (require super admin and EE)',
      successDescription: 'Success message',
    })
    .input(z.array(ExportedUserSchema)),
  getUsersExport: oc
    .route({
      method: 'GET',
      path: '/users/export',
      tags: ['user'],
      summary: 'global export users (require super admin and EE)',
      successDescription: 'exported users',
    })
    .output(z.array(ExportedUserSchema)),
  getUsersExtJwtTokens: oc
    .route({
      method: 'GET',
      path: '/users/ext_jwt_tokens',
      tags: ['user'],
      summary: 'list external JWT tokens (ee only)',
      successDescription: 'list of external JWT tokens',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        active_only: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(ExternalJwtTokenSchema)),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .input(
      z.object({ touch_point: z.string().exactOptional(), use_case: z.string().exactOptional() }),
    )
    .output(z.string()),
  deleteWWorkspaceUsersDeleteUsername: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/users/delete/{username}',
      tags: ['user', 'admin'],
      summary:
        'delete user (require admin privilege, except for the creator of a fork removing a non-admin member of the fork)',
      successDescription: 'delete user',
    })
    .input(z.object({ workspace: z.string(), username: z.string() })),
  getWWorkspaceUsersOffboardPreviewUsername: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/users/offboard_preview/{username}',
      tags: ['user', 'admin'],
      summary: 'preview offboarding for a workspace user (require admin privilege)',
      successDescription: 'offboard preview with object counts',
    })
    .input(z.object({ workspace: z.string(), username: z.string() }))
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
      z.object({
        workspace: z.string(),
        username: z.string(),
        reassign_to: z
          .string()
          .meta({ description: "Target for reassignment: 'u/{username}' or 'f/{folder}'" }),
        new_on_behalf_of_user: z
          .string()
          .meta({
            description:
              'Required when reassign_to is a folder. The username whose identity will be used as permissioned_as for schedules and triggers.',
          })
          .exactOptional(),
        delete_user: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether to also remove the user from the workspace' })
          .exactOptional(),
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
    .input(z.object({ email: z.string() }))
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
      z.object({
        email: z.string(),
        reassignments: z
          .record(z.string(), WorkspaceReassignmentSchema)
          .meta({ description: 'Map of workspace_id to reassignment config' })
          .exactOptional(),
        delete_user: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether to also remove the user from the instance' })
          .exactOptional(),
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
    .input(z.object({ workspace: z.string(), username: z.string() })),
  getGithubAppConnectedRepositories: oc
    .route({
      method: 'GET',
      path: '/github_app/connected_repositories',
      tags: ['Git Sync'],
      summary: 'get connected repositories',
      successDescription: 'connected repositories',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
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
    .output(z.array(WorkspaceSchema)),
  getWorkspacesAllowedDomainAutoInvite: oc
    .route({
      method: 'GET',
      path: '/workspaces/allowed_domain_auto_invite',
      tags: ['workspace'],
      summary: 'is domain allowed for auto invi',
      successDescription: 'domain allowed or not',
    })
    .output(z.boolean()),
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
    .input(z.object({ workspace_ids: z.array(z.string()) }))
    .output(z.record(z.string(), z.enum(['active', 'archived', 'deleted']))),
  postWorkspacesSessionWorkspaceRetention: oc
    .route({
      method: 'POST',
      path: '/workspaces/session_workspace_retention',
      tags: ['workspace'],
      summary: 'get the AI session retention of workspaces referenced by client-side sessions',
      successDescription:
        'map of workspace id to its `ai_config.sessions_retention_days`; a workspace without a retention, or one the caller cannot be authenticated into, is absent',
    })
    .input(z.object({ workspace_ids: z.array(z.string()) }))
    .output(z.record(z.string(), z.int())),
  getWWorkspaceWorkspacesGetAsSuperadmin: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/get_as_superadmin',
      tags: ['workspace'],
      summary: 'get workspace as super admin (require to be super admin)',
      successDescription: 'workspace',
    })
    .input(z.object({ workspace: z.string() }))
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(WorkspaceSchema)),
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
      z.object({
        workspace: z.string(),
        id: z.string(),
        name: z.string(),
        color: z.string().exactOptional(),
        forked_datatables: z
          .array(
            z.object({
              name: z.string().meta({ description: 'Datatable name' }),
              new_dbname: z.string().meta({ description: 'New database name for the fork' }),
              fork_behavior: z
                .enum(['schema_only', 'schema_and_data'])
                .meta({
                  description:
                    'What the fork request copies into `new_dbname`, which it creates — with the owners and grants of a data table under roles. This server refuses an entry without it; servers predating it expect `new_dbname` created and filled beforehand.',
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        shared_ducklakes: z
          .array(z.string())
          .meta({
            description:
              "Lake names the fork SHARES with the parent (reads and writes the parent's lake directly). Every lake not listed gets the default isolated fork namespace with read-defer to the parent.",
          })
          .exactOptional(),
        shared_storages: z
          .array(z.string())
          .meta({
            description:
              "Workspace storages the fork SHARES with the parent (`_default_` for the primary one): it reads and writes the parent's objects directly. Every storage not listed is isolated: the fork writes under its own prefix and reads through to the parent's objects.",
          })
          .exactOptional(),
        is_dev_workspace: z
          .boolean()
          .meta({
            description:
              'Create the fork as a persistent dev workspace (id not required to carry the wm-fork- prefix; at most one per parent)',
          })
          .exactOptional(),
        lock_prod_deploy: z
          .boolean()
          .meta({
            description:
              'When creating a dev workspace, lock the parent (prod) against direct deployment',
          })
          .exactOptional(),
        lock_prod_forking: z
          .boolean()
          .meta({ description: 'When creating a dev workspace, prevent forking the parent (prod)' })
          .exactOptional(),
        copy_members: z
          .boolean()
          .meta({
            description:
              "Copy the parent's members (users + group memberships) into the fork so the team can work in it",
          })
          .exactOptional(),
        dev_workspace_label: z
          .enum(['dev', 'qa', 'test', 'uat', 'staging', 'demo', 'sandbox', 'preprod'])
          .meta({
            description:
              "Environment label for the dev workspace: its badge text and the branch it deploys to. Ignored for non-dev forks. Omitted defaults to 'dev'",
          })
          .exactOptional(),
      }),
    )
    .output(z.array(z.uuid())),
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
      z.object({
        workspace: z.string(),
        background: z.stringbool().exactOptional(),
        id: z.string(),
        name: z.string(),
        color: z.string().exactOptional(),
        forked_datatables: z
          .array(
            z.object({
              name: z.string().meta({ description: 'Datatable name' }),
              new_dbname: z.string().meta({ description: 'New database name for the fork' }),
              fork_behavior: z
                .enum(['schema_only', 'schema_and_data'])
                .meta({
                  description:
                    'What the fork request copies into `new_dbname`, which it creates — with the owners and grants of a data table under roles. This server refuses an entry without it; servers predating it expect `new_dbname` created and filled beforehand.',
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        shared_ducklakes: z
          .array(z.string())
          .meta({
            description:
              "Lake names the fork SHARES with the parent (reads and writes the parent's lake directly). Every lake not listed gets the default isolated fork namespace with read-defer to the parent.",
          })
          .exactOptional(),
        shared_storages: z
          .array(z.string())
          .meta({
            description:
              "Workspace storages the fork SHARES with the parent (`_default_` for the primary one): it reads and writes the parent's objects directly. Every storage not listed is isolated: the fork writes under its own prefix and reads through to the parent's objects.",
          })
          .exactOptional(),
        is_dev_workspace: z
          .boolean()
          .meta({
            description:
              'Create the fork as a persistent dev workspace (id not required to carry the wm-fork- prefix; at most one per parent)',
          })
          .exactOptional(),
        lock_prod_deploy: z
          .boolean()
          .meta({
            description:
              'When creating a dev workspace, lock the parent (prod) against direct deployment',
          })
          .exactOptional(),
        lock_prod_forking: z
          .boolean()
          .meta({ description: 'When creating a dev workspace, prevent forking the parent (prod)' })
          .exactOptional(),
        copy_members: z
          .boolean()
          .meta({
            description:
              "Copy the parent's members (users + group memberships) into the fork so the team can work in it",
          })
          .exactOptional(),
        dev_workspace_label: z
          .enum(['dev', 'qa', 'test', 'uat', 'staging', 'demo', 'sandbox', 'preprod'])
          .meta({
            description:
              "Environment label for the dev workspace: its badge text and the branch it deploys to. Ignored for non-dev forks. Omitted defaults to 'dev'",
          })
          .exactOptional(),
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
    .input(z.object({ workspace: z.string(), creation_id: z.uuid() }))
    .output(
      z.object({
        status: z.enum(['running', 'completed', 'failed']),
        step: z
          .string()
          .meta({ description: 'the part of the copy a running fork is in' })
          .exactOptional(),
        error: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        dev_workspace_id: z.string(),
        lock_prod_deploy: z.boolean().exactOptional(),
        lock_prod_forking: z.boolean().exactOptional(),
        dev_workspace_label: z
          .enum(['dev', 'qa', 'test', 'uat', 'staging', 'demo', 'sandbox', 'preprod'])
          .meta({
            description:
              "Environment label; also names the branch the dev workspace deploys to. Omitted defaults to 'dev'",
          })
          .exactOptional(),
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
    .input(z.object({ workspace: z.string(), dev_workspace_id: z.string() })),
  getWWorkspaceWorkspacesGetDevWorkspace: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/get_dev_workspace',
      tags: ['workspace'],
      summary: "this workspace's active canonical dev workspace, if any",
      successDescription: 'the dev workspace, or null if none',
    })
    .input(z.object({ workspace: z.string() }))
    .output(
      z
        .object({
          id: z.string(),
          name: z.string(),
          dev_workspace_label: z
            .string()
            .nullable()
            .meta({
              description: "Environment label, e.g. 'dev' or 'staging'; null defaults to 'dev'",
            })
            .exactOptional(),
        })
        .nullable(),
    ),
  postWorkspacesExists: oc
    .route({
      method: 'POST',
      path: '/workspaces/exists',
      tags: ['workspace'],
      summary: 'exists workspace',
      successDescription: 'status',
    })
    .input(z.object({ id: z.string() })),
  postWorkspacesExistsUsername: oc
    .route({
      method: 'POST',
      path: '/workspaces/exists_username',
      tags: ['workspace'],
      summary: 'exists username',
      successDescription: 'status',
    })
    .input(z.object({ id: z.string(), username: z.string() })),
  postSettingsRefreshCustomInstanceUserPwd: oc
    .route({
      method: 'POST',
      path: '/settings/refresh_custom_instance_user_pwd',
      tags: ['setting'],
      summary:
        'Refreshes the passwords for the custom_instance_user and the custom_instance_replication_user (used by postgres triggers)',
      successDescription: 'Success',
    })
    .output(z.object({})),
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
    .input(z.object({ rotate_passwords: z.boolean().exactOptional() }))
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
    .output(z.record(z.string(), CustomInstanceDbSchema)),
  postSettingsExternalInstancePgDatabasesName: oc
    .route({
      method: 'POST',
      path: '/settings/external_instance_pg/databases/{name}',
      tags: ['setting'],
      summary: 'Creates a database on the external instance cluster (enterprise edition only)',
      successDescription: 'database created',
    })
    .input(z.object({ name: z.string(), tag: CustomInstanceDbTagSchema.exactOptional() }))
    .output(z.any()),
  deleteSettingsExternalInstancePgDatabasesName: oc
    .route({
      method: 'DELETE',
      path: '/settings/external_instance_pg/databases/{name}',
      tags: ['setting'],
      summary:
        'Drops a database Windmill created on the external instance cluster, refused while a data table, Ducklake catalog or pending fork cleanup uses it',
      successDescription: 'database dropped',
    })
    .input(z.object({ name: z.string() }))
    .output(z.any()),
  postSettingsListCustomInstancePgDatabases: oc
    .route({
      method: 'POST',
      path: '/settings/list_custom_instance_pg_databases',
      tags: ['setting'],
      summary: 'Returns the set-up statuses of custom instance pg databases',
      successDescription: 'Statuses of all custom instance dbs',
    })
    .output(z.record(z.string(), CustomInstanceDbSchema)),
  getSettingsDatatableRoles: oc
    .route({
      method: 'GET',
      path: '/settings/datatable_roles',
      tags: ['setting'],
      summary: 'list the data table roles of one Windmill-managed Postgres cluster',
      successDescription: "the cluster's role catalog",
    })
    .input(z.object({ cluster: DatatableRoleClusterSchema.exactOptional() }))
    .output(z.array(InstanceDatatableRoleSchema)),
  postSettingsDatatableRoles: oc
    .route({
      method: 'POST',
      path: '/settings/datatable_roles',
      tags: ['setting'],
      summary: 'create a data table role on a Windmill-managed Postgres cluster',
      successDescription: 'the created role',
    })
    .input(
      z.object({
        name: z.string(),
        cluster: DatatableRoleClusterSchema.exactOptional(),
        take_over: z
          .boolean()
          .meta({
            description:
              'manage a Postgres role of that name that already exists on the cluster, replacing its password, instead of refusing it. A role with cluster-wide attributes or memberships is refused either way\n',
          })
          .exactOptional(),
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
      z.object({
        id: z.string(),
        name: z.string().exactOptional(),
        enabled: z.boolean().exactOptional(),
      }),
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
    .input(z.object({ id: z.string() })),
  postSettingsSetupCustomInstancePgDatabaseName: oc
    .route({
      method: 'POST',
      path: '/settings/setup_custom_instance_pg_database/{name}',
      tags: ['setting'],
      summary:
        'Runs CREATE DATABASE on the Windmill Postgres and grants access to the custom_instance_user',
      successDescription: 'status',
    })
    .input(z.object({ name: z.string(), tag: CustomInstanceDbTagSchema.exactOptional() }))
    .output(CustomInstanceDbSchema),
  postSettingsDropCustomInstancePgDatabaseName: oc
    .route({
      method: 'POST',
      path: '/settings/drop_custom_instance_pg_database/{name}',
      tags: ['setting'],
      summary: 'Drops a custom instance database (superadmin only, irreversible)',
      successDescription: 'status',
    })
    .input(z.object({ name: z.string() })),
  getSettingsGlobalKey: oc
    .route({
      method: 'GET',
      path: '/settings/global/{key}',
      tags: ['setting'],
      summary: 'get global settings',
      successDescription: 'status',
    })
    .input(
      z.object({ key: z.string(), dangerously_reveal_secrets: z.stringbool().exactOptional() }),
    )
    .output(z.any()),
  postSettingsGlobalKey: oc
    .route({
      method: 'POST',
      path: '/settings/global/{key}',
      tags: ['setting'],
      summary: 'post global settings',
      successDescription: 'status',
    })
    .input(z.object({ key: z.string(), value: z.any().exactOptional() })),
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
      z.object({
        instance_banner: z.any().exactOptional(),
        accent_color: z.any().exactOptional(),
        api_base_url: z.any().exactOptional(),
        api_base_url_applies_to: z.any().exactOptional(),
      }),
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
    .output(z.any()),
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
    .output(z.object({ private_ranges_trusted: z.boolean() })),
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
    .output(z.boolean()),
  postSettingsTestSmtp: oc
    .route({
      method: 'POST',
      path: '/settings/test_smtp',
      tags: ['setting'],
      summary: 'test smtp',
      successDescription: 'status',
    })
    .input(
      z.object({
        to: z.string(),
        smtp: z.object({
          host: z.string(),
          username: z.string(),
          password: z.string(),
          port: z.int(),
          from: z.string(),
          tls_implicit: z.boolean(),
          disable_tls: z.boolean(),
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
    .input(
      z.array(
        z.object({ email: z.string().exactOptional(), slack_channel: z.string().exactOptional() }),
      ),
    ),
  getSettingsCriticalAlerts: oc
    .route({
      method: 'GET',
      path: '/settings/critical_alerts',
      tags: ['setting'],
      summary: 'Get all critical alerts',
      successDescription: 'Successfully retrieved all critical alerts',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .meta({ description: 'The page number to retrieve (minimum value is 1)' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .meta({ description: 'Number of alerts per page (maximum is 100)' })
          .exactOptional(),
        acknowledged: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Filter by acknowledgment status; true for acknowledged, false for unacknowledged, and omit for all alerts',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        alerts: z.array(CriticalAlertSchema).exactOptional(),
        total_rows: z
          .int()
          .meta({ description: 'Total number of rows matching the query.', examples: [100] })
          .exactOptional(),
        total_pages: z
          .int()
          .meta({ description: 'Total number of pages based on the page size.', examples: [10] })
          .exactOptional(),
      }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.string().meta({ examples: ['Critical alert acknowledged'] })),
  postSettingsCriticalAlertsAcknowledgeAll: oc
    .route({
      method: 'POST',
      path: '/settings/critical_alerts/acknowledge_all',
      tags: ['setting'],
      summary: 'Acknowledge all unacknowledged critical alerts',
      successDescription: 'Successfully acknowledged all unacknowledged critical alerts.',
    })
    .output(z.string().meta({ examples: ['All unacknowledged critical alerts acknowledged'] })),
  postSettingsTestLicenseKey: oc
    .route({
      method: 'POST',
      path: '/settings/test_license_key',
      tags: ['setting'],
      summary: 'test license key',
      successDescription: 'status',
    })
    .input(z.object({ license_key: z.string() })),
  postSettingsTestObjectStorageConfig: oc
    .route({
      method: 'POST',
      path: '/settings/test_object_storage_config',
      tags: ['setting'],
      summary: 'test object storage config',
      successDescription: 'status',
    })
    .input(z.any()),
  getSettingsObjectStorageUsage: oc
    .route({
      method: 'GET',
      path: '/settings/object_storage_usage',
      tags: ['setting'],
      summary: 'get current or last object storage usage computation (null if never run)',
      successDescription: 'current or last storage-usage computation state',
    })
    .output(
      z
        .object({
          running: z.boolean(),
          started_at: z.iso.datetime({ offset: true }),
          finished_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
          current_prefix: z.string().nullable().exactOptional(),
          scanned_objects: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          folders: z.array(
            z.object({
              prefix: z.string(),
              size: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              partial: z.boolean().exactOptional(),
            }),
          ),
          error: z.string().nullable().exactOptional(),
        })
        .nullable(),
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
      z
        .object({
          running: z.boolean(),
          started_at: z.iso.datetime({ offset: true }),
          finished_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
          phase: z.string(),
          total_service: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          processed_service: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          total_jobs: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          processed_jobs: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          s3_deleted: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          s3_not_found: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .exactOptional(),
          orphans_scanned: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          orphans_deleted: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          errors: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          last_error: z.string().nullable().exactOptional(),
        })
        .nullable(),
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
      z
        .object({
          last_xmin: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          last_ts: z.iso.datetime({ offset: true }).nullable().exactOptional(),
          bootstrapping: z.boolean(),
          last_exported_audit_ts: z.iso.datetime({ offset: true }).nullable().exactOptional(),
          last_run_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
          last_run_exported: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          updated_at: z.iso.datetime({ offset: true }),
          owner: z.string().nullable().exactOptional(),
        })
        .nullable(),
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
      z.object({
        from: z.iso
          .datetime({ offset: true })
          .meta({ description: 'inclusive lower bound of the window to export' }),
        to: z.iso
          .datetime({ offset: true })
          .meta({ description: 'exclusive upper bound of the window to export' }),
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
      z
        .object({
          running: z.boolean(),
          started_at: z.iso.datetime({ offset: true }),
          finished_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
          phase: z.string(),
          from: z.iso.datetime({ offset: true }),
          to: z.iso.datetime({ offset: true }),
          rows_written: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          objects_written: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          last_ts: z.iso.datetime({ offset: true }).nullable().exactOptional(),
          errors: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          last_error: z.string().nullable().exactOptional(),
        })
        .nullable(),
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
    .input(z.object({ worker_group: z.string() })),
  getSettingsGetStats: oc
    .route({
      method: 'GET',
      path: '/settings/get_stats',
      tags: ['setting'],
      summary: 'get telemetry stats with HMAC signature (EE only)',
      successDescription: 'telemetry stats JSON with signature',
    })
    .output(z.object({ signature: z.string().exactOptional(), data: z.string().exactOptional() })),
  getSettingsLatestKeyRenewalAttempt: oc
    .route({
      method: 'GET',
      path: '/settings/latest_key_renewal_attempt',
      tags: ['setting'],
      summary: 'get latest key renewal attempt',
      successDescription: 'status',
    })
    .output(
      z.object({ result: z.string(), attempted_at: z.iso.datetime({ offset: true }) }).nullable(),
    ),
  postSettingsRenewLicenseKey: oc
    .route({
      method: 'POST',
      path: '/settings/renew_license_key',
      tags: ['setting'],
      summary: 'renew license key',
      successDescription: 'status',
    })
    .input(z.object({ license_key: z.string().exactOptional() })),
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
      z
        .object({
          seats_used: z
            .number()
            .meta({ description: 'Author-equivalent seats consumed (authors + 0.5 × operators)' })
            .exactOptional(),
          seats_cap: z.int().exactOptional(),
          author_count: z.int().exactOptional(),
          operator_count: z.int().exactOptional(),
          current_cu: z
            .number()
            .meta({
              description: 'Sum of CU rate across workers that pinged in the last 2 minutes.',
            })
            .exactOptional(),
          cu_cap: z.number().exactOptional(),
          cu_over_cap: z.boolean().exactOptional(),
        })
        .nullable(),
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
    .output(z.object({ instance_hash: z.string().nullable().exactOptional() })),
  postSettingsCustomerPortal: oc
    .route({
      method: 'POST',
      path: '/settings/customer_portal',
      tags: ['setting'],
      summary: 'create customer portal session',
      successDescription: 'url to portal',
    })
    .input(z.object({ license_key: z.string().exactOptional() })),
  postSamlTestMetadata: oc
    .route({
      method: 'POST',
      path: '/saml/test_metadata',
      tags: ['setting'],
      summary: 'test metadata',
      successDescription: 'status',
    })
    .input(z.string()),
  getSettingsListGlobal: oc
    .route({
      method: 'GET',
      path: '/settings/list_global',
      tags: ['setting'],
      summary: 'list global settings',
      successDescription: 'list of settings',
    })
    .input(z.object({ dangerously_reveal_secrets: z.stringbool().exactOptional() }))
    .output(z.array(GlobalSettingSchema)),
  getSettingsGithubAppStaleWebhooks: oc
    .route({
      method: 'GET',
      path: '/settings/github_app_stale_webhooks',
      tags: ['setting'],
      summary: 'list git-sync repositories whose webhook still points at a previous receiver',
      successDescription: 'repositories needing their git sync settings re-saved',
    })
    .output(
      z.array(
        z.object({
          workspace_id: z.string(),
          git_repo_resource_path: z.string(),
          registered_url: z.string().nullable().exactOptional(),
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
    .input(z.object({ dangerously_reveal_secrets: z.stringbool().exactOptional() }))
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
      z.object({
        worker: z.string().meta({ description: 'minimum version for normal workers' }),
        agent: z.string().meta({ description: 'minimum version for agent workers' }),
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
      z.object({
        settings: HttpStoreSettingsSchema,
        workspace_id: z
          .string()
          .meta({ description: 'workspace of a variable whose secret exists in the store' }),
        path: z
          .string()
          .meta({ description: 'path of a variable whose secret exists in the store' }),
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
      z.object({
        if_expiring_in_less_than_s: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({ progress: z.int().exactOptional(), skipped_all: z.boolean().exactOptional() }),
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
      z.object({ progress: z.int().exactOptional(), skipped_all: z.boolean().exactOptional() }),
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
      z.object({
        workspace: z.string(),
        endpoint_async: z.string(),
        endpoint_sync: z.string(),
        summary: z.string(),
        description: z.string().exactOptional(),
        kind: z.string(),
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
    .output(z.array(WorkspaceInviteSchema)),
  getWWorkspaceUsersWhoami: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/users/whoami',
      tags: ['user'],
      summary: 'whoami',
      successDescription: 'user',
    })
    .input(z.object({ workspace: z.string() }))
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
    .input(z.object({ workspace: z.string(), job_token: z.string() }))
    .output(z.object({ token: z.string() })),
  getWWorkspaceGithubAppRepoArchivePath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/github_app/repo_archive/{path}',
      tags: ['workspace'],
      summary: 'download a gzipped tarball of a GitHub App repository',
      successDescription: 'gzipped tarball of the repository at the resolved commit',
    })
    .input(z.object({ workspace: z.string(), path: z.string(), ref: z.string().exactOptional() })),
  postWWorkspaceGithubAppInstallFromWorkspace: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/github_app/install_from_workspace',
      tags: ['Git Sync'],
      summary: 'Install a GitHub installation from another workspace',
      successDescription: 'Installation successfully copied',
    })
    .input(
      z.object({
        workspace: z.string(),
        source_workspace_id: z
          .string()
          .meta({ description: 'The ID of the workspace containing the installation to copy' }),
        installation_id: z
          .number()
          .meta({ description: 'The ID of the GitHub installation to copy' }),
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
    .input(z.object({ workspace: z.string(), installation_id: z.coerce.bigint().pipe(z.int64()) })),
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
      z.object({
        workspace: z.string(),
        installationId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ jwt_token: z.string().exactOptional() })),
  postWWorkspaceGithubAppImport: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/github_app/import',
      tags: ['Git Sync'],
      summary: 'Import GitHub installation from JWT token',
      description: 'Imports a GitHub installation from a JWT token exported from another instance',
      successDescription: 'Successfully imported the installation',
    })
    .input(z.object({ workspace: z.string(), jwt_token: z.string() })),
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
      z.object({
        workspace: z.string(),
        base_url: z.string().meta({ description: 'The GitLab instance, e.g. https://gitlab.com' }),
        token: z
          .string()
          .meta({
            description:
              'A project access token with the api scope, or a group token that reaches the project',
          }),
        search: z
          .string()
          .meta({ description: 'Narrow the list to projects matching this text' })
          .exactOptional(),
      }),
    )
    .output(z.array(GitlabProjectSchema)),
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
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(
      z.object({
        origin: z.enum(['held', 'borrowed']).exactOptional(),
        provider: z.literal('gitlab').exactOptional(),
      }),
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
      z.object({
        workspace: z.string(),
        repo_url: z
          .string()
          .meta({
            description:
              'The repository the credential is for, and the key it is stored under. It is served for this repository and no other, so repointing a resource elsewhere cannot carry the token along.',
          }),
        token: z.string().meta({ description: 'The access token, as pasted' }),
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
      z.object({
        workspace: z.string(),
        installation_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The GitHub App installation ID from GHES' }),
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
      z.object({
        base_url: z.string(),
        app_slug: z.string(),
        client_id: z.string(),
        app_owner: z.string().nullable().exactOptional(),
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
      z.array(
        z.object({
          installation_id: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          account_id: z
            .string()
            .meta({ description: "GitHub login of the installation's account (org or user)" }),
          assigned_workspaces: z.array(
            z.object({ workspace_id: z.string(), provisioned_by_admin: z.boolean() }),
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
      z.object({
        workspace_id: z.string(),
        installation_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
      z.object({ workspace_id: z.string(), installation_id: z.coerce.bigint().pipe(z.int64()) }),
    ),
  postUsersAcceptInvite: oc
    .route({
      method: 'POST',
      path: '/users/accept_invite',
      tags: ['user'],
      summary: 'accept invite to workspace',
      successDescription: 'status',
    })
    .input(z.object({ workspace_id: z.string(), username: z.string().exactOptional() })),
  postUsersDeclineInvite: oc
    .route({
      method: 'POST',
      path: '/users/decline_invite',
      tags: ['user'],
      summary: 'decline invite to workspace',
      successDescription: 'status',
    })
    .input(z.object({ workspace_id: z.string() })),
  postWWorkspaceWorkspacesInviteUser: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/invite_user',
      tags: ['workspace'],
      summary: 'invite user to workspace',
      successDescription: 'status',
    })
    .input(
      z.object({
        workspace: z.string(),
        email: z.string(),
        is_admin: z.boolean(),
        operator: z
          .boolean()
          .meta({ description: 'Legacy role selector, true for the `operator` role.' })
          .exactOptional(),
        role: z
          .string()
          .meta({
            description:
              "The workspace role to give, one of the workspace's roles. Wins over `operator`.",
          })
          .exactOptional(),
        parent_workspace_id: z.string().nullable().exactOptional(),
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
      z.object({
        workspace: z.string(),
        email: z.string(),
        is_admin: z.boolean(),
        username: z.string().exactOptional(),
        operator: z
          .boolean()
          .meta({ description: 'Legacy role selector, true for the `operator` role.' })
          .exactOptional(),
        role: z
          .string()
          .meta({
            description:
              "The workspace role to give, one of the workspace's roles. Wins over `operator`.",
          })
          .exactOptional(),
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
      z.object({
        workspace: z.string(),
        username: z.string(),
        is_admin: z
          .boolean()
          .meta({
            description:
              'Grant the service account workspace admin. Defaults to false. Cannot be combined with operator=true.',
          })
          .exactOptional(),
        operator: z
          .boolean()
          .meta({
            description:
              'Make the service account an operator. Defaults to true for backward compatibility. Set to false to count as a developer (1 seat) instead of 0.5 seat.',
          })
          .exactOptional(),
        add_to_deployers: z
          .boolean()
          .meta({
            description:
              'Add the service account to the workspace `wm_deployers` group on creation. Recommended when the account will be used as a CLI sync / CI deploy identity so it can deploy on behalf of other users.',
          })
          .exactOptional(),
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
    .input(z.object({ workspace: z.string(), username: z.string() })),
  postWWorkspaceUsersExitImpersonation: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/users/exit_impersonation',
      tags: ['user'],
      summary: 'exit service account impersonation',
      successDescription: 'exited impersonation',
    })
    .input(z.object({ workspace: z.string(), token: z.string() })),
  postWWorkspaceWorkspacesDeleteInvite: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/delete_invite',
      tags: ['workspace'],
      summary: 'delete user invite',
      successDescription: 'status',
    })
    .input(
      z.object({
        workspace: z.string(),
        email: z.string(),
        is_admin: z.boolean(),
        operator: z.boolean(),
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
    .input(z.object({ workspace: z.string() })),
  postWorkspacesUnarchiveWorkspace: oc
    .route({
      method: 'POST',
      path: '/workspaces/unarchive/{workspace}',
      tags: ['workspace'],
      summary: 'unarchive workspace',
      successDescription: 'status',
    })
    .input(z.object({ workspace: z.string() })),
  deleteWorkspacesDeleteWorkspace: oc
    .route({
      method: 'DELETE',
      path: '/workspaces/delete/{workspace}',
      tags: ['workspace'],
      summary: 'delete workspace (require super admin)',
      successDescription: 'status',
    })
    .input(z.object({ workspace: z.string(), only_delete_forks: z.stringbool().exactOptional() })),
  postWWorkspaceWorkspacesLeave: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/leave',
      tags: ['workspace'],
      summary: 'leave workspace',
      successDescription: 'status',
    })
    .input(z.object({ workspace: z.string() })),
  getWWorkspaceWorkspacesGetWorkspaceName: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/get_workspace_name',
      tags: ['workspace'],
      summary: 'get workspace name',
      successDescription: 'status',
    })
    .input(z.object({ workspace: z.string() })),
  postWWorkspaceWorkspacesChangeWorkspaceName: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/change_workspace_name',
      tags: ['workspace'],
      summary: 'change workspace name',
      successDescription: 'status',
    })
    .input(z.object({ workspace: z.string(), new_name: z.string().exactOptional() })),
  postWWorkspaceWorkspacesChangeWorkspaceId: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/change_workspace_id',
      tags: ['workspace'],
      summary: 'change workspace id',
      successDescription: 'status',
    })
    .input(
      z.object({
        workspace: z.string(),
        new_id: z.string().exactOptional(),
        new_name: z.string().exactOptional(),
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
    .input(z.object({ workspace: z.string(), color: z.string().exactOptional() })),
  getWWorkspaceUsersWhoisUsername: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/users/whois/{username}',
      tags: ['user'],
      summary: 'whois',
      successDescription: 'user',
    })
    .input(z.object({ workspace: z.string(), username: z.string() }))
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
      z.object({
        workspace: z.string(),
        runs: z.boolean().meta({ description: 'Whether operators can view runs' }),
        schedules: z.boolean().meta({ description: 'Whether operators can view schedules' }),
        resources: z.boolean().meta({ description: 'Whether operators can view resources' }),
        variables: z.boolean().meta({ description: 'Whether operators can view variables' }),
        assets: z.boolean().meta({ description: 'Whether operators can view assets' }),
        audit_logs: z.boolean().meta({ description: 'Whether operators can view audit logs' }),
        triggers: z.boolean().meta({ description: 'Whether operators can view triggers' }),
        groups: z.boolean().meta({ description: 'Whether operators can view groups page' }),
        folders: z.boolean().meta({ description: 'Whether operators can view folders page' }),
        workers: z.boolean().meta({ description: 'Whether operators can view workers page' }),
        builder_flows: z
          .boolean()
          .meta({
            description:
              'Whether operators can compose flows out of existing runnables (consumes a full seat). Omitting the field leaves the stored value unchanged.',
          })
          .exactOptional(),
        builder_apps: z
          .boolean()
          .meta({
            description:
              'Whether operators can compose full-code apps out of existing runnables (consumes a full seat). Omitting the field leaves the stored value unchanged.',
          })
          .exactOptional(),
        manage_schedules: z
          .boolean()
          .meta({
            description:
              'Whether operators can create, edit and delete schedules. Granted unless withdrawn; omitting the field leaves the stored value unchanged.',
          })
          .exactOptional(),
        manage_triggers: z
          .boolean()
          .meta({
            description:
              'Whether operators can create, edit and delete triggers. Granted unless withdrawn; omitting the field leaves the stored value unchanged.',
          })
          .exactOptional(),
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
    .input(z.object({ workspace: z.string() }))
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
    .input(z.object({ workspace: z.string() })),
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
    .input(z.object({ workspace: z.string(), target_workspace_id: z.string() }))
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
    .input(z.object({ workspace: z.string(), target_workspace_id: z.string() }))
    .output(
      z.object({
        candidates: z
          .int()
          .meta({ description: 'Number of candidate items the comparison will evaluate' }),
        scanned_at: z.iso.datetime({ offset: true }),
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
    .input(z.object({ workspace: z.string(), fork_workspace_id: z.string() }))
    .output(z.any()),
  getUsersExistsEmail: oc
    .route({
      method: 'GET',
      path: '/users/exists/{email}',
      tags: ['user'],
      summary: 'exists email',
      successDescription: 'user',
    })
    .input(z.object({ email: z.string() }))
    .output(z.boolean()),
  getUsersListAsSuperAdmin: oc
    .route({
      method: 'GET',
      path: '/users/list_as_super_admin',
      tags: ['user'],
      summary: 'list all users as super admin (require to be super amdin)',
      successDescription: 'user',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        active_only: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(GlobalUserInfoSchema)),
  getWWorkspaceWorkspacesListPendingInvites: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/list_pending_invites',
      tags: ['workspace'],
      summary: 'list pending invites for a workspace',
      successDescription: 'user',
    })
    .input(z.object({ workspace: z.string() }))
    .output(z.array(WorkspaceInviteSchema)),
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
    .input(z.object({ workspace: z.string() }))
    .output(
      z.object({
        workspace_id: z.string(),
        slack_name: z.string().exactOptional(),
        slack_team_id: z.string().exactOptional(),
        teams_team_id: z.string().exactOptional(),
        teams_team_name: z.string().exactOptional(),
        teams_team_guid: z.string().exactOptional(),
        large_file_storage: LargeFileStorageSchema.exactOptional(),
        datatable: DataTableSettingsSchema.exactOptional(),
        deploy_ui: WorkspaceDeployUISettingsSchema.exactOptional(),
        mute_critical_alerts: z.boolean().exactOptional(),
        add_admins_and_developers_to_forks: z
          .boolean()
          .meta({
            description:
              'Whether every new fork of this workspace starts with its admins and developers as members, keeping their role.',
          }),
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
    .input(z.object({ workspace: z.string() }))
    .output(
      z.object({
        workspace_id: z.string().exactOptional(),
        slack_name: z.string().exactOptional(),
        slack_team_id: z.string().exactOptional(),
        slack_command_script: z.string().exactOptional(),
        slack_oauth_client_id: z.string().exactOptional(),
        slack_oauth_client_secret: z.string().exactOptional(),
        teams_team_id: z.string().exactOptional(),
        teams_command_script: z.string().exactOptional(),
        teams_team_name: z.string().exactOptional(),
        teams_team_guid: z.string().exactOptional(),
        auto_invite: AutoInviteConfigSchema.exactOptional(),
        plan: z.string().exactOptional(),
        customer_id: z.string().exactOptional(),
        webhook: z.string().exactOptional(),
        webhook_events: z
          .array(WorkspaceWebhookEventTypeSchema)
          .meta({ description: 'event types the webhook is sent; absent sends every event' })
          .exactOptional(),
        ai_config: AIConfigSchema.exactOptional(),
        error_handler: ErrorHandlerConfigSchema.exactOptional(),
        success_handler: SuccessHandlerConfigSchema.exactOptional(),
        variable_expiration_handler: VariableExpirationHandlerConfigSchema.exactOptional(),
        large_file_storage: LargeFileStorageSchema.exactOptional(),
        ducklake: DucklakeSettingsSchema.exactOptional(),
        dbt_warehouses: DbtWarehousesSchema.exactOptional(),
        datatable: DataTableSettingsSchema.exactOptional(),
        git_sync: WorkspaceGitSyncSettingsSchema.exactOptional(),
        deploy_ui: WorkspaceDeployUISettingsSchema.exactOptional(),
        default_app: z.string().exactOptional(),
        default_scripts: WorkspaceDefaultScriptsSchema.exactOptional(),
        mute_critical_alerts: z.boolean().exactOptional(),
        color: z.string().exactOptional(),
        operator_settings: OperatorSettingsSchema.exactOptional(),
        public_app_execution_limit_per_minute: z
          .int()
          .meta({
            description:
              'Rate limit for public app executions per minute per server. NULL or 0 means disabled.',
          })
          .exactOptional(),
        error_handler_fallback_to_instance_alerts: z
          .boolean()
          .meta({
            description:
              'Report failed jobs to the instance critical alert channels when no workspace error handler is set.',
          })
          .exactOptional(),
        guest_jwt_public_key: z
          .string()
          .meta({
            description:
              'PEM public key a guest JWT (`jwt_guest_`) is verified against for this workspace. Mutually exclusive with `guest_jwt_jwks_url`.',
          })
          .exactOptional(),
        guest_jwt_jwks_url: z
          .string()
          .meta({
            description:
              'JWKS URL a guest JWT (`jwt_guest_`) is verified against for this workspace. Mutually exclusive with `guest_jwt_public_key`.',
          })
          .exactOptional(),
        add_admins_and_developers_to_forks: z
          .boolean()
          .meta({
            description:
              'Whether every new fork of this workspace starts with its admins and developers as members, keeping their role.',
          })
          .exactOptional(),
      }),
    ),
  getWWorkspaceWorkspacesGetDeployTo: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/get_deploy_to',
      tags: ['workspace'],
      summary: 'get the workspace this one deploys into (its fork parent)',
      successDescription: 'status',
    })
    .input(z.object({ workspace: z.string() }))
    .output(z.object({ deploy_to: z.string().exactOptional() })),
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
    .input(z.object({ workspace: z.string() }))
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
    .input(z.object({ workspace: z.string(), target: RemoteDeployTargetSchema.exactOptional() })),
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
    .input(z.object({ workspace: z.string(), token: z.string(), target: RemoteDeployTargetSchema }))
    .output(RemoteDeployConnectionSchema),
  postWWorkspaceRemoteDeployDisconnect: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/remote_deploy/disconnect',
      tags: ['workspace'],
      summary: "forget the caller's token for the remote deploy target",
      successDescription: 'status',
    })
    .input(z.object({ workspace: z.string() })),
  getWWorkspaceWorkspacesIsPremium: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/is_premium',
      tags: ['workspace'],
      summary: 'get if workspace is premium',
      successDescription: 'status',
    })
    .input(z.object({ workspace: z.string() }))
    .output(z.boolean()),
  getWWorkspaceWorkspacesBillableSeats: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/billable_seats',
      tags: ['workspace'],
      summary: 'get the billable seats of the workspace the plan is billed on',
      successDescription: 'billable seats',
    })
    .input(z.object({ workspace: z.string() }))
    .output(
      z.object({
        developers: z
          .int()
          .meta({
            description:
              "Omitted when the seats counted are another workspace's, as they are for a fork resolving to its billing root.",
          })
          .exactOptional(),
        operators: z
          .int()
          .meta({
            description:
              "Omitted when the seats counted are another workspace's, as they are for a fork resolving to its billing root.",
          })
          .exactOptional(),
        service_accounts: z
          .int()
          .meta({
            description:
              "Enabled service accounts, half a seat each like operators. Omitted when the seats counted are another workspace's, as they are for a fork resolving to its billing root.",
          })
          .exactOptional(),
        seats: z.int(),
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
      z.object({ workspace: z.string(), skip_subscription_fetch: z.stringbool().exactOptional() }),
    )
    .output(
      z.object({
        premium: z.boolean(),
        usage: z.number().exactOptional(),
        owner: z.string(),
        status: z.string().exactOptional(),
        is_past_due: z.boolean(),
        is_canceled: z
          .boolean()
          .meta({
            description:
              'the team plan was canceled this month; it stays premium until the month ends, capped at max_tolerated_executions',
          })
          .exactOptional(),
        max_tolerated_executions: z.number().exactOptional(),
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
    .input(z.object({ workspace: z.string() }))
    .output(
      z.object({
        threshold_alert_amount: z.number().exactOptional(),
        last_alert_sent: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
  postWWorkspaceWorkspacesThresholdAlert: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/threshold_alert',
      tags: ['workspace'],
      summary: 'set threshold alert info',
      successDescription: 'status',
    })
    .input(z.object({ workspace: z.string(), threshold_alert_amount: z.number().exactOptional() })),
  postWWorkspaceWorkspacesRebuildDependencyMap: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/rebuild_dependency_map',
      tags: ['workspace'],
      summary: 'rebuild dependency map',
      successDescription: 'status',
    })
    .input(z.object({ workspace: z.string() })),
  getWWorkspaceWorkspacesGetDependentsImportedPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/get_dependents/{imported_path}',
      tags: ['workspace'],
      summary: 'get dependents of an imported path',
      successDescription: 'list of dependents',
    })
    .input(z.object({ workspace: z.string(), imported_path: z.string() }))
    .output(z.array(DependencyDependentSchema)),
  getWWorkspaceWorkspacesGetImportsImporterPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/get_imports/{importer_path}',
      tags: ['workspace'],
      summary: 'get script imports for an importer path',
      successDescription: 'list of imported script paths',
    })
    .input(z.object({ workspace: z.string(), importer_path: z.string() }))
    .output(z.array(z.string())),
  postWWorkspaceWorkspacesGetDependentsAmounts: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/get_dependents_amounts',
      tags: ['workspace'],
      summary: 'get dependents amounts for multiple imported paths',
      successDescription: 'list of dependents amounts',
    })
    .input(z.object({ workspace: z.string() }))
    .output(z.array(DependentsAmountSchema)),
  getWWorkspaceWorkspacesGetDependencyMap: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/get_dependency_map',
      tags: ['workspace'],
      summary: 'get dependency map',
      successDescription: 'dmap',
    })
    .input(z.object({ workspace: z.string() }))
    .output(z.array(DependencyMapSchema)),
  postWWorkspaceWorkspacesEditSlackCommand: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/edit_slack_command',
      tags: ['workspace'],
      summary: 'edit slack command',
      successDescription: 'status',
    })
    .input(z.object({ workspace: z.string(), slack_command_script: z.string().exactOptional() })),
  getWWorkspaceWorkspacesSlackOauthConfig: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/slack_oauth_config',
      tags: ['workspace'],
      summary: 'get workspace slack oauth config',
      successDescription: 'slack oauth config',
    })
    .input(z.object({ workspace: z.string() }))
    .output(
      z.object({
        slack_oauth_client_id: z.string().nullable().exactOptional(),
        slack_oauth_client_secret: z
          .string()
          .nullable()
          .meta({ description: 'Masked with *** if set' })
          .exactOptional(),
        slack_signing_secret: z
          .string()
          .nullable()
          .meta({ description: 'Masked with *** if set' })
          .exactOptional(),
      }),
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
      z.object({
        workspace: z.string(),
        slack_oauth_client_id: z.string(),
        slack_oauth_client_secret: z.string(),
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
    .input(z.object({ workspace: z.string() })),
  postWWorkspaceWorkspacesSlackSigningSecret: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/slack_signing_secret',
      tags: ['workspace'],
      summary: "set the signing secret of the workspace's own slack app",
      successDescription: 'status',
    })
    .input(
      z.object({
        workspace: z.string(),
        slack_signing_secret: z.string().nullable().exactOptional(),
      }),
    ),
  postWWorkspaceWorkspacesEditTeamsCommand: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/edit_teams_command',
      tags: ['workspace'],
      summary: 'edit teams command',
      successDescription: 'status',
    })
    .input(z.object({ workspace: z.string(), slack_command_script: z.string().exactOptional() })),
  getWWorkspaceWorkspacesAvailableTeamsIds: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/available_teams_ids',
      tags: ['workspace'],
      summary: 'list available teams ids',
      successDescription: 'status',
    })
    .input(
      z.object({
        workspace: z.string(),
        search: z.string().exactOptional(),
        next_link: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        teams: z
          .array(
            z.object({
              team_name: z.string().exactOptional(),
              team_id: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        total_count: z
          .int()
          .meta({ description: 'Total number of teams across all pages' })
          .exactOptional(),
        per_page: z
          .int()
          .meta({
            description: 'Number of teams per page (configurable via TEAMS_PER_PAGE env var)',
          })
          .exactOptional(),
        next_link: z
          .string()
          .nullable()
          .meta({ description: 'URL to fetch next page of results. Null if no more pages.' })
          .exactOptional(),
      }),
    ),
  getWWorkspaceWorkspacesAvailableTeamsChannels: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/available_teams_channels',
      tags: ['workspace'],
      summary: 'list available channels for a specific team',
      successDescription: 'List of channels for the specified team',
    })
    .input(z.object({ workspace: z.string(), team_id: z.string() }))
    .output(
      z.object({
        channels: z
          .array(
            z.object({
              channel_name: z.string().exactOptional(),
              channel_id: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        total_count: z.int().exactOptional(),
      }),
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
      z.object({
        workspace: z.string(),
        team_id: z.string().exactOptional(),
        team_name: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        bot_token: z
          .string()
          .meta({ description: 'xoxb-... bot token obtained at api.slack.com/apps' }),
        team_id: z.string(),
        team_name: z.string(),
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
      z.object({
        workspace: z.string(),
        hub_script_path: z.string().exactOptional(),
        channel: z.string().exactOptional(),
        test_msg: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        hub_script_path: z.string().exactOptional(),
        channel: z.string().exactOptional(),
        test_msg: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        operator: z.boolean().exactOptional(),
        role: z
          .string()
          .meta({
            description:
              "The workspace role to give, one of the workspace's roles. Wins over `operator`.",
          })
          .exactOptional(),
        invite_all: z.boolean().exactOptional(),
        auto_add: z.boolean().exactOptional(),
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
      z.object({
        workspace: z.string(),
        groups: z.array(z.string()).exactOptional(),
        roles: z.record(z.string(), z.string()).exactOptional(),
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
      z.object({
        workspace: z.string(),
        webhook: z
          .string()
          .meta({ description: 'the URL to POST events to. Omitted or empty removes the webhook.' })
          .exactOptional(),
        events: z
          .array(WorkspaceWebhookEventTypeSchema)
          .nullable()
          .meta({
            description:
              'event types to send, at least one. Omitted keeps the stored filter, null sends every event.\n',
          })
          .exactOptional(),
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
      z.object({
        workspace: z.string(),
        providers: z.record(z.string(), AIProviderConfigSchema).exactOptional(),
        default_model: AIProviderModelSchema.exactOptional(),
        metadata_model: AIProviderModelSchema.exactOptional(),
        code_completion_model: AIProviderModelSchema.exactOptional(),
        custom_prompts: z.record(z.string(), z.string()).exactOptional(),
        max_tokens_per_model: z.record(z.string(), z.int().min(1).max(2000000)).exactOptional(),
        free_tier: FreeTierInfoSchema.exactOptional(),
        model_pricing: z.record(z.string(), ModelPriceOverrideSchema).exactOptional(),
        context_window_per_model: z
          .record(z.string(), z.int().min(1024).max(10000000))
          .meta({
            description:
              'Context window in tokens per `provider:model`, overriding the built-in table the AI chat uses to decide when to compact its history.',
          })
          .exactOptional(),
        copilot_disabled: z
          .boolean()
          .meta({
            description:
              "Hides the Windmill AI assistant (chat, sessions, code generation, completion, fixes) from the workspace UI. Read from the workspace's own settings even when the providers served fall back to the instance config. AI agent steps and the AI sandbox in flows are unaffected.",
          })
          .exactOptional(),
        sessions_storage_disabled: z
          .boolean()
          .meta({
            description:
              "Stops browsers from backing their AI sessions up to the workspace's object storage. Read from the workspace's own settings like `copilot_disabled`.",
          })
          .exactOptional(),
        sessions_retention_days: z
          .int()
          .min(1)
          .max(3650)
          .meta({
            description:
              "The server deletes the backup of a session no push has reached for this many days. Unset keeps backups until the user deletes the session. Read from the workspace's own settings like `copilot_disabled`.",
          })
          .exactOptional(),
        web_search: AIWebSearchConfigSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        effective_ai_config: AIConfigSchema,
        has_instance_ai_config: z.boolean(),
        uses_instance_ai_config: z.boolean(),
        instance_ai_summary: InstanceAISummarySchema.exactOptional(),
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
      z.object({
        workspace: z.string(),
        secrets: z.enum(['redacted', 'encrypted']).exactOptional(),
      }),
    )
    .output(z.any()),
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
      z.object({
        workspace: z.string(),
        document: z
          .any()
          .meta({
            description:
              'The settings to apply, in the layout of the document. A secret given as `__SENSITIVE_AND_UNCHANGED__` keeps its stored value; one prefixed with `$encrypted:` is decrypted with the workspace key.',
          }),
        replace: z
          .boolean()
          .meta({
            description:
              'Clear the settings `wmill sync push` clears when settings.yaml omits them. Otherwise a setting the document omits is left as it is.',
          })
          .exactOptional(),
        dry_run: z
          .boolean()
          .meta({ description: 'Only compute the changes, without applying them.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        changes: z.array(z.object({ key: z.string(), before: z.any(), after: z.any() })),
        applied: z.boolean(),
        warnings: z.array(z.string()).exactOptional(),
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
    .input(z.object({ workspace: z.string() }))
    .output(
      z.object({
        has_instance_ai_config: z.boolean(),
        uses_instance_ai_config: z.boolean(),
        instance_ai_summary: InstanceAISummarySchema.exactOptional(),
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
    .input(z.object({ workspace: z.string() }))
    .output(AIConfigSchema),
  postWWorkspaceWorkspacesEditErrorHandler: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/edit_error_handler',
      tags: ['workspace'],
      summary: 'edit error handler',
      successDescription: 'status',
    })
    .input(z.object({ workspace: z.string() })),
  postWWorkspaceWorkspacesEditVariableExpirationHandler: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/edit_variable_expiration_handler',
      tags: ['workspace'],
      summary: 'edit variable expiration handler',
      successDescription: 'status',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z
          .string()
          .nullable()
          .meta({ description: 'Path to the variable expiration handler script or flow' })
          .exactOptional(),
        extra_args: ScriptArgsSchema.exactOptional(),
        muted_on_user_path: z
          .boolean()
          .meta({ description: 'Do not run the handler for variables on a personal (u/) path' })
          .exactOptional(),
        notify_before_secs: z
          .int()
          .min(0)
          .meta({
            description:
              "How long before a variable's value expires the handler runs. 1 day when omitted.",
          })
          .exactOptional(),
        remind_every_secs: z
          .int()
          .min(0)
          .meta({
            description:
              'Run the handler again at this interval until the value expires. No reminders when omitted or 0.',
          })
          .exactOptional(),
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
    .input(z.object({ workspace: z.string() })),
  postWWorkspaceWorkspacesEditLargeFileStorageConfig: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/edit_large_file_storage_config',
      tags: ['workspace'],
      summary: 'edit large file storage settings',
      successDescription: 'status',
    })
    .input(
      z.object({
        workspace: z.string(),
        large_file_storage: LargeFileStorageSchema.exactOptional(),
      }),
    )
    .output(z.any()),
  postWWorkspaceWorkspacesEditDbtWarehouses: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/edit_dbt_warehouses',
      tags: ['workspace'],
      summary: "edit the workspace's dbt warehouses",
      successDescription: 'status',
    })
    .input(z.object({ workspace: z.string(), dbt_warehouses: DbtWarehousesSchema.exactOptional() }))
    .output(z.any()),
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
    .input(z.object({ workspace: z.string() })),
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
    .input(z.object({ workspace: z.string(), name: z.string() }))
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
    .input(z.object({ workspace: z.string(), name: z.string() })),
  getWWorkspaceWorkspacesListDucklakes: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/list_ducklakes',
      tags: ['workspace'],
      summary: 'list ducklakes',
      successDescription: 'status',
    })
    .input(z.object({ workspace: z.string() }))
    .output(z.array(z.string())),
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
      z.object({
        workspace: z.string(),
        table: z.string().exactOptional(),
        path_prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor_table: z.string().exactOptional(),
        cursor_kind: z.string().exactOptional(),
        cursor_name: z.string().exactOptional(),
        cursor_script: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        metrics: z.array(DataMetricSchema),
        next_cursor: z
          .object({
            table_path: z.string(),
            kind: z.string(),
            name: z.string(),
            script_path: z.string(),
          })
          .meta({
            description:
              'Present when more rows may follow: pass its fields back as the `cursor_*` params. Absent means the catalog is exhausted.\n',
          })
          .exactOptional(),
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
    .input(z.object({ workspace: z.string() }))
    .output(
      z.array(
        z.object({
          name: z.string(),
          resource_type: z.enum(['postgres', 'instance', 'external_instance']),
          resource_path: z.string(),
          governing_workspace_id: z.string().exactOptional(),
          database_workspace_id: z
            .string()
            .meta({
              description:
                'The workspace owning the database this entry points at, when it is not this workspace.',
            })
            .exactOptional(),
          permissioned: z.boolean(),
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
    .input(z.object({ workspace: z.string(), datatable_name: z.string() }))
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
      z.object({
        workspace: z.string(),
        datatable_name: z.string(),
        permissioned: z.boolean(),
        default_role: z
          .string()
          .meta({
            description:
              "The id of one of `roles`, `admin` (the default), or `$none` for no default role: a connection that names no role then holds its viewer's roles only.",
          })
          .exactOptional(),
        roles: z.array(DatatableRoleTenantsSchema).exactOptional(),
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
      z.object({
        workspace: z.string(),
        datatable_name: z.string(),
        kind: z.enum(['database', 'schema', 'table']),
        schema: z.string().exactOptional(),
        table: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        datatable_name: z.string(),
        target: AclTargetSchema,
        change: AclChangeSchema,
        statements: z
          .array(z.string())
          .meta({
            description:
              'The statements the plan showed. Required to apply, which plans again and refuses if the result differs.',
          })
          .exactOptional(),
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
      z.object({
        workspace: z.string(),
        datatable_name: z.string(),
        target: AclTargetSchema,
        change: AclChangeSchema,
        statements: z
          .array(z.string())
          .meta({
            description:
              'The statements the plan showed. Required to apply, which plans again and refuses if the result differs.',
          })
          .exactOptional(),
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
    .input(z.object({ workspace: z.string(), datatable_name: z.string() }))
    .output(
      z.object({ permissioned: z.boolean(), roles: z.array(z.string()), default_role: z.string() }),
    ),
  getWWorkspaceWorkspacesListDatatableSchemas: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/list_datatable_schemas',
      tags: ['workspace'],
      summary: 'list schemas of all connected Datatables',
      successDescription: 'schemas of all datatables',
    })
    .input(z.object({ workspace: z.string() }))
    .output(z.array(DataTableSchemaSchema)),
  getWWorkspaceWorkspacesTestDatatableConnectionDatatableName: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/test_datatable_connection/{datatable_name}',
      tags: ['workspace'],
      summary: "check what the data table's database lets its role do",
      successDescription: 'connection and privilege report',
    })
    .input(z.object({ workspace: z.string(), datatable_name: z.string() }))
    .output(
      z.object({
        user: z.string(),
        schema: z.string().nullable(),
        can_create_table: z.boolean(),
        can_create_schema: z.boolean(),
        migrations_table_exists: z.boolean(),
        suggested_grants: z.array(z.string()),
        suggested_search_path: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        datatable_name: z.string().exactOptional(),
        role_for: z.string().exactOptional(),
        role: z.string().exactOptional(),
      }),
    )
    .output(z.array(DataTableTablesSchema)),
  getWWorkspaceWorkspacesGetDatatableTableSchema: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/get_datatable_table_schema',
      tags: ['workspace'],
      summary: 'get one Datatable table schema',
      successDescription: 'schema of one datatable table',
    })
    .input(
      z.object({
        workspace: z.string(),
        datatable_name: z.string(),
        schema_name: z.string(),
        table_name: z.string(),
        role: z.string().exactOptional(),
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
    .input(z.object({ workspace: z.string(), settings: DucklakeSettingsSchema }))
    .output(z.any()),
  postWWorkspaceWorkspacesEditDatatableConfig: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/edit_datatable_config',
      tags: ['workspace'],
      summary: 'edit datatable settings',
      successDescription: 'status',
    })
    .input(
      z.object({
        workspace: z.string(),
        settings: DataTableSettingsSchema,
        renames: z
          .array(z.object({ from: z.string(), to: z.string() }))
          .meta({ description: 'data tables renamed in this save, so their migrations cascade' })
          .exactOptional(),
        deleted_datatables: z
          .array(z.string())
          .meta({
            description: 'data tables removed in this save, so their migrations are deleted',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        stranded_references: z
          .array(z.object({ workspace_id: z.string(), datatable: z.string() }))
          .meta({
            description:
              'Data tables in other workspaces that were governed by one this save deleted and no longer resolve.',
          })
          .exactOptional(),
      }),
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
      z.object({
        workspace: z.string(),
        datatable_name: z.string(),
        up_to: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        only: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        schema: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        applied: z.array(
          z.object({
            version: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
            name: z.string(),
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
      z.object({
        workspace: z.string(),
        datatable_name: z.string(),
        only: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    )
    .output(
      z.object({
        rolled_back: z.array(
          z.object({
            version: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
            name: z.string(),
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
    .input(z.object({ workspace: z.string() }))
    .output(z.array(DatatableMigrationSchema)),
  getWWorkspaceWorkspacesDatatableMigrationsStatusDatatableName: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/datatable_migrations_status/{datatable_name}',
      tags: ['workspace'],
      summary: "list a datatable's migrations with their applied status",
      successDescription: 'migrations with status',
    })
    .input(z.object({ workspace: z.string(), datatable_name: z.string() }))
    .output(
      z.object({
        enabled: z.boolean(),
        migrations: z.array(DatatableMigrationWithStatusSchema),
        error: z.string().exactOptional(),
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
    .input(z.object({ workspace: z.string(), datatable_name: z.string() })),
  postWWorkspaceWorkspacesDisableDatatableMigrationsDatatableName: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/disable_datatable_migrations/{datatable_name}',
      tags: ['workspace'],
      summary:
        'opt a datatable out of migrations, deleting all of them (admins / super admins only)',
      successDescription: 'status',
    })
    .input(z.object({ workspace: z.string(), datatable_name: z.string() })),
  postWWorkspaceWorkspacesCreateDatatableMigrationDatatableName: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/create_datatable_migration/{datatable_name}',
      tags: ['workspace'],
      summary: 'create a single datatable migration (version generated server-side)',
      successDescription: 'created migration',
    })
    .input(
      z.object({
        workspace: z.string(),
        datatable_name: z.string(),
        name: z.string(),
        code_up: z.string(),
        code_down: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        datatable_name: z.string(),
        timestamp: z.coerce.bigint().pipe(z.int64()),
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
      z.object({
        workspace: z.string(),
        datatable_name: z.string(),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z.string(),
        code_up: z.string(),
        code_down: z.string().exactOptional(),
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
    .input(z.object({ workspace: z.string(), datatable_name: z.string() }))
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
      z.object({
        workspace: z.string(),
        source: z
          .string()
          .meta({
            description:
              "Datatable source to determine connection info: 'datatable://name' or '$res:path'",
          }),
        target_dbname: z.string().meta({ description: 'Name for the new database' }),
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
    .input(z.object({ workspace: z.string(), datatable_names: z.array(z.string()) }))
    .output(z.array(z.string())),
  postWWorkspaceWorkspacesDropForkedDucklakeNamespaces: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/drop_forked_ducklake_namespaces',
      tags: ['workspace'],
      summary:
        "drop this fork workspace's ducklake namespaces (catalog metadata schemas + data files)",
      successDescription: 'list of errors (empty if all succeeded)',
    })
    .input(z.object({ workspace: z.string() }))
    .output(z.array(z.string())),
  postWWorkspaceWorkspacesImportPgDatabase: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/import_pg_database',
      tags: ['workspace'],
      summary: 'import a PostgreSQL database from source to target via pg_dump',
      successDescription: 'status',
    })
    .input(
      z.object({
        workspace: z.string(),
        source: z
          .string()
          .meta({ description: "Source database: 'datatable://name' or '$res:path'" }),
        target: z
          .string()
          .meta({ description: "Target database: 'datatable://name' or '$res:path'" }),
        target_dbname_override: z
          .string()
          .meta({ description: 'Override the target database name' })
          .exactOptional(),
        fork_behavior: z.enum(['schema_only', 'schema_and_data', 'keep_original']),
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
      z.object({
        workspace: z.string(),
        source: z
          .string()
          .meta({ description: "Source database: 'datatable://name' or '$res:path'" }),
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
      z.object({
        workspace: z.string(),
        source: z.string().meta({ description: "Source datatable, e.g. 'datatable://main'" }),
      }),
    )
    .output(
      z.record(
        z.string(),
        z.record(
          z.string(),
          z.object({
            name: z.string(),
            columns: z.array(
              z.object({
                name: z.string(),
                datatype: z.string(),
                primary_key: z.boolean().exactOptional(),
                default_value: z.string().exactOptional(),
                nullable: z.boolean().exactOptional(),
              }),
            ),
            foreign_keys: z.array(
              z.object({
                target_table: z.string().exactOptional(),
                columns: z.array(
                  z.object({
                    source_column: z.string().exactOptional(),
                    target_column: z.string().exactOptional(),
                  }),
                ),
                on_delete: z.string(),
                on_update: z.string(),
                fk_constraint_name: z.string().exactOptional(),
              }),
            ),
            pk_constraint_name: z.string().exactOptional(),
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
    .input(z.object({ workspace: z.string() }))
    .output(
      z.object({
        enabled: z.boolean().exactOptional(),
        reason: z.string().nullable().exactOptional(),
        max_repos: z.int().nullable().exactOptional(),
        user_count: z.int().nullable().exactOptional(),
        max_users: z.int().nullable().exactOptional(),
      }),
    ),
  getWWorkspaceWorkspacesGitSyncDeployMode: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/git_sync_deploy_mode',
      tags: ['workspace'],
      summary: 'Get how local changes deploy to this workspace via git sync',
      successDescription: 'Git sync deploy mode',
    })
    .input(z.object({ workspace: z.string(), branch: z.string().exactOptional() }))
    .output(
      z.object({
        configured: z
          .boolean()
          .meta({ description: 'At least one git-sync repository is configured.' }),
        deploy_on_push: z
          .boolean()
          .meta({
            description:
              'True means a `git push` is confirmed to deploy via auto-pull: exactly one licensed, deliverable repository tracks the branch. False is *not confirmed* rather than a definite no — it also covers unlicensed, ambiguous (several repos track it), and conservative false-negatives; determine the deploy path another way (CI `git push`, or `wmill sync push`).',
          }),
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
      z.object({
        workspace: z.string(),
        git_sync_settings: WorkspaceGitSyncSettingsSchema.exactOptional(),
      }),
    )
    .output(z.any()),
  postWWorkspaceWorkspacesEditGitSyncRepository: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/edit_git_sync_repository',
      tags: ['workspace'],
      summary: 'add or update individual git sync repository',
      successDescription: 'status',
    })
    .input(
      z.object({
        workspace: z.string(),
        git_repo_resource_path: z
          .string()
          .meta({ description: 'The resource path of the git repository to update' }),
        repository: GitRepositorySettingsSchema,
      }),
    )
    .output(z.any()),
  deleteWWorkspaceWorkspacesDeleteGitSyncRepository: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/workspaces/delete_git_sync_repository',
      tags: ['workspace'],
      summary: 'delete individual git sync repository',
      successDescription: 'status',
    })
    .input(
      z.object({
        workspace: z.string(),
        git_repo_resource_path: z
          .string()
          .meta({ description: 'The resource path of the git repository to delete' }),
      }),
    )
    .output(z.any()),
  postWWorkspaceWorkspacesEditDeployUiConfig: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/edit_deploy_ui_config',
      tags: ['workspace'],
      summary: 'edit workspace deploy ui settings',
      successDescription: 'status',
    })
    .input(
      z.object({
        workspace: z.string(),
        deploy_ui_settings: WorkspaceDeployUISettingsSchema.exactOptional(),
      }),
    )
    .output(z.any()),
  postWWorkspaceWorkspacesEditDefaultApp: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/edit_default_app',
      tags: ['workspace'],
      summary: 'edit default app for workspace',
      successDescription: 'status',
    })
    .input(z.object({ workspace: z.string(), default_app_path: z.string().exactOptional() })),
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
    .input(z.object({ workspace: z.string(), add_admins_and_developers_to_forks: z.boolean() })),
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
      z.object({
        workspace: z.string(),
        public_key: z
          .string()
          .meta({ description: 'A PEM public key (RS or ES family).' })
          .exactOptional(),
        jwks_url: z
          .string()
          .meta({ description: 'A JWKS URL whose keys are fetched and refreshed.' })
          .exactOptional(),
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
    .input(z.object({ workspace: z.string() }))
    .output(GuestUsageSchema),
  getWWorkspaceWorkspacesDefaultScripts: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/default_scripts',
      tags: ['workspace'],
      summary: 'get default scripts for workspace',
      successDescription: 'status',
    })
    .input(z.object({ workspace: z.string() }))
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
      z.object({
        workspace: z.string(),
        order: z.array(z.string()).exactOptional(),
        hidden: z.array(z.string()).exactOptional(),
        default_script_content: z.record(z.string(), z.string()).exactOptional(),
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
      z.object({
        workspace: z.string(),
        name: z
          .string()
          .meta({
            description:
              'Environment variable name. New names must be a plain JS identifier (matching ^[A-Za-z_$][A-Za-z0-9_$]*$) since the name is spliced into the NativeTS/Bun worker prologue; otherwise the request is rejected with 400. Existing names can still be updated regardless of shape.',
          }),
        value: z.string().exactOptional(),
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
    .input(z.object({ workspace: z.string() }))
    .output(z.object({ key: z.string() })),
  postWWorkspaceWorkspacesEncryptionKey: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/encryption_key',
      tags: ['workspace'],
      summary: 'update the encryption key for this workspace',
      successDescription: 'status',
    })
    .input(
      z.object({
        workspace: z.string(),
        new_key: z.string(),
        skip_reencrypt: z.boolean().exactOptional(),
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
    .input(z.object({ workspace: z.string() }))
    .output(
      z.object({
        default_app_path: z.string().exactOptional(),
        default_app_raw: z.boolean().exactOptional(),
      }),
    ),
  getWWorkspaceWorkspacesUsage: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/usage',
      tags: ['workspace'],
      summary: 'get usage',
      successDescription: 'usage',
    })
    .input(z.object({ workspace: z.string() })),
  getWWorkspaceWorkspacesUsedTriggers: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/used_triggers',
      tags: ['workspace'],
      summary: 'get used triggers',
      successDescription: 'status',
    })
    .input(z.object({ workspace: z.string() }))
    .output(
      z.object({
        http_routes_used: z.boolean(),
        websocket_used: z.boolean(),
        kafka_used: z.boolean(),
        nats_used: z.boolean(),
        postgres_used: z.boolean(),
        mqtt_used: z.boolean(),
        amqp_used: z.boolean(),
        gcp_used: z.boolean(),
        azure_used: z.boolean(),
        sqs_used: z.boolean(),
        email_used: z.boolean(),
        nextcloud_used: z.boolean(),
        google_used: z.boolean(),
        github_used: z.boolean(),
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
    .input(z.object({ workspace: z.string() }))
    .output(z.array(UserSchema)),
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
      z.object({
        workspace: z.string(),
        search: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(z.object({ email: z.string(), username: z.string().exactOptional() }))),
  getWWorkspaceUsersListUsage: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/users/list_usage',
      tags: ['user'],
      summary: 'list users usage',
      successDescription: 'user',
    })
    .input(z.object({ workspace: z.string() }))
    .output(z.array(UserUsageSchema)),
  getWWorkspaceUsersListUsernames: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/users/list_usernames',
      tags: ['user'],
      summary: 'list usernames',
      successDescription: 'user',
    })
    .input(z.object({ workspace: z.string() }))
    .output(z.array(z.string())),
  getWWorkspaceUsersUsernameToEmailUsername: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/users/username_to_email/{username}',
      tags: ['user'],
      summary: 'get email from username',
      successDescription: 'email',
    })
    .input(z.object({ workspace: z.string(), username: z.string() })),
  getTokensListScopes: oc
    .route({
      method: 'GET',
      path: '/tokens/list/scopes',
      tags: ['token'],
      summary: 'list of available scopes',
      successDescription: 'list of available scopes',
    })
    .output(z.array(ScopeDomainSchema)),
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
      z.object({
        workspace: z.string().exactOptional(),
        path: z.string().exactOptional(),
        method: z.string().exactOptional(),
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
      z.object({
        workspace_ids: z.array(z.string()).exactOptional(),
        scopes: z.array(z.string()).exactOptional(),
        read_only: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(TokenAdminRelianceSchema)),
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
      z.object({
        email: z.string(),
        expires_in_s: z
          .int()
          .meta({ description: 'link lifetime in seconds, at most 900 (default 600)' })
          .exactOptional(),
        rd: z
          .string()
          .meta({
            description:
              'same-origin path the browser lands on after login (default /user/workspaces)',
          })
          .exactOptional(),
        require_login_type: z
          .string()
          .meta({
            description:
              'mint only while the account still has this login type (for example pending_oauth), so a link stops working once the owner has set a password or signed in with a provider',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ url: z.string(), expires_at: z.iso.datetime({ offset: true }) })),
  getUsersCloudTrialOffer: oc
    .route({
      method: 'GET',
      path: '/users/cloud_trial_offer',
      tags: ['user'],
      summary:
        'whether the signed-in account holds an unconsumed pre-approved self-hosted trial offer (cloud only)',
      successDescription: 'offer state',
    })
    .output(z.object({ offered: z.boolean() })),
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
      z.object({
        email: z.string(),
        consumed: z
          .boolean()
          .meta({
            description:
              'mark the offer used (a trial or subscription now exists) instead of recording it',
          })
          .exactOptional(),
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
      z.object({
        location: z.string(),
        reason: z
          .string()
          .meta({
            description:
              'present when the portal refused (e.g. the account already has a subscription); the offer is then spent',
          })
          .exactOptional(),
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
    .output(z.object({ profile: z.any().nullable().exactOptional() })),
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
      z.object({
        email: z.string(),
        profile: z
          .object({})
          .meta({
            description:
              "free-form context from the invite, every key optional. The frontend reads `touch_point` (answers onboarding's source question), `company` and `workspace_name` (prefill the first workspace's name), `hub_projects` (slugs surfaced first on an empty workspace), `tools` (integrations, used to pick hub projects when none are named) and `starter_prompts` (`[{label, prompt}]`, replacing the home page's example prompts); unknown keys are kept and ignored",
          }),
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
    .input(z.object({ token_prefix: z.string() })),
  postUsersTokensUpdateScopesTokenPrefix: oc
    .route({
      method: 'POST',
      path: '/users/tokens/update_scopes/{token_prefix}',
      tags: ['user'],
      summary: 'update scopes of an existing token (owner only)',
      successDescription: 'scopes updated',
    })
    .input(
      z.object({
        token_prefix: z.string(),
        scopes: z.array(z.string()).nullable().exactOptional(),
      }),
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
      z.object({
        token_prefix: z.string(),
        expiration: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'new expiration (null = never expires)' })
          .exactOptional(),
        allowed_ips: z
          .array(z.string())
          .nullable()
          .meta({ description: 'IPs or CIDRs the token may be used from (null = anywhere)' })
          .exactOptional(),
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
    .input(z.object({ token_prefix: z.string(), label: z.string().nullable().exactOptional() })),
  getUsersTokensList: oc
    .route({
      method: 'GET',
      path: '/users/tokens/list',
      tags: ['user'],
      summary: 'list token',
      successDescription: 'truncated token',
    })
    .input(
      z.object({
        exclude_ephemeral: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(TruncatedTokenSchema)),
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
      z.object({
        flag: z
          .enum(['all', 'superadmin', 'admin', 'all_workspaces', 'never_expires', 'unused'])
          .exactOptional(),
        search: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        after_last_used_at: z.iso.datetime({ offset: true }).exactOptional(),
        after_token_prefix: z.string().exactOptional(),
      }),
    )
    .output(z.array(TokenForReviewSchema)),
  deleteUsersTokensDeleteAsSuperAdminEmailTokenPrefix: oc
    .route({
      method: 'DELETE',
      path: '/users/tokens/delete_as_super_admin/{email}/{token_prefix}',
      tags: ['user'],
      summary: "delete another user's token (superadmin only, EE)",
      successDescription: 'delete token',
    })
    .input(z.object({ email: z.string(), token_prefix: z.string() })),
  getOidcSigningStatus: oc
    .route({
      method: 'GET',
      path: '/oidc/signing_status',
      tags: ['oidc'],
      summary: 'what signs OIDC tokens and the keys the JWKS serves (ee only, superadmin)',
      successDescription: 'OIDC signing status',
    })
    .output(
      z.object({
        mode: z.enum(['database', 'file', 'external']),
        keys: z.array(
          z.object({
            kid: z.string().exactOptional(),
            alg: z.string(),
            state: z.enum(['pending', 'active', 'retired', 'published']),
            source: z.enum(['signer', 'database', 'file', 'publish_dir']),
          }),
        ),
        signer: z
          .object({
            last_refresh_success: z.iso.datetime({ offset: true }).exactOptional(),
            last_refresh_error: z.string().exactOptional(),
            breaker: z.enum(['closed', 'open', 'half_open']),
            max_rps: z.number(),
            current_rps: z.number(),
            keys_from_store: z
              .boolean()
              .meta({
                description:
                  'the keys served are those stored by the last accepted listing, the signer has not answered this server yet',
              })
              .exactOptional(),
            tls_files_error: z
              .string()
              .meta({ description: 'why the mTLS files on disk are not the ones in use' })
              .exactOptional(),
          })
          .meta({ description: 'set when an external signer is configured' })
          .exactOptional(),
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
      z.object({
        workspace: z.string(),
        audience: z.string(),
        expires_in: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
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
      z.object({
        workspace: z.string(),
        already_encrypted: z.stringbool().exactOptional(),
        path: z.string().meta({ description: 'The path to the variable' }),
        value: z
          .string()
          .meta({
            description:
              "The value of the variable. For a secret, `$external:vault://<path>#<key>` stores a reference to an existing secret in the instance's external HashiCorp Vault (path as `vault kv get` takes it) instead of a value; without `#<key>` it reads the whole secret as a JSON object of its fields. It is resolved on each read, only under the path prefixes a superadmin allowed for the workspace, and is returned as-is when the secret is not decrypted.\n",
          }),
        is_secret: z.boolean().meta({ description: 'Whether the variable is a secret' }),
        description: z.string().meta({ description: 'The description of the variable' }),
        account: z
          .int()
          .meta({
            description:
              'Ignored. A variable is linked to an OAuth account only when `createAccount` creates both.',
            deprecated: true,
          })
          .exactOptional(),
        is_oauth: z
          .boolean()
          .meta({ description: 'Whether the variable is an OAuth variable' })
          .exactOptional(),
        expires_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "When to garbage-collect the variable. Used for ephemeral secrets; the variable is deleted once this is reached. Not the value's expiry — see value_valid_until.\n",
          })
          .exactOptional(),
        value_valid_until: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "When the value stored in this variable stops working. Triggers the workspace's variable expiration handler ahead of it, by the handler's `notify_before_secs` (1 day by default); never causes the variable to be deleted.\n",
          })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
        ws_specific: z.boolean().exactOptional(),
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
    .input(z.object({ workspace: z.string() })),
  getWWorkspaceVariablesExternalSecretPrefixes: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/variables/external_secret_prefixes',
      tags: ['variable'],
      summary: 'list the external secret prefixes allowed for this workspace (admin only)',
      successDescription: 'allowed prefixes, such as vault://secret/team',
    })
    .input(z.object({ workspace: z.string() }))
    .output(z.array(z.string())),
  deleteWWorkspaceVariablesDeletePath: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/variables/delete/{path}',
      tags: ['variable'],
      summary: 'delete variable',
      successDescription: 'variable deleted',
    })
    .input(z.object({ workspace: z.string(), path: z.string() })),
  deleteWWorkspaceVariablesDeleteBulk: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/variables/delete_bulk',
      tags: ['variable'],
      summary: 'delete variables in bulk',
      successDescription: 'deleted paths',
    })
    .input(z.object({ workspace: z.string(), paths: z.array(z.string()) }))
    .output(z.array(z.string())),
  postWWorkspaceVariablesUpdatePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/variables/update/{path}',
      tags: ['variable'],
      summary: 'update variable',
      successDescription: 'variable updated',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        already_encrypted: z.stringbool().exactOptional(),
        value: z
          .string()
          .meta({
            description:
              'The new value of the variable. Accepts an `$external:vault://<path>[#<key>]` reference for a secret, as in CreateVariable.',
          })
          .exactOptional(),
        is_secret: z
          .boolean()
          .meta({ description: 'Whether the variable is a secret' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'The new description of the variable' })
          .exactOptional(),
        value_valid_until: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              "When the value stored in this variable stops working. Omit to leave it unchanged; send null to clear it. Changing it re-arms the workspace's variable expiration handler.\n",
          })
          .exactOptional(),
        unlink_account: z
          .boolean()
          .meta({
            description:
              'Detach the OAuth account the variable refreshes through, deleting it when no other variable uses it.',
          })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
        ws_specific: z.boolean().exactOptional(),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        decrypt_secret: z.stringbool().exactOptional(),
        include_encrypted: z.stringbool().exactOptional(),
        get_draft: z.stringbool().exactOptional(),
      }),
    )
    .output(z.intersection(ListableVariableSchema, UserDraftOverlaySchema)),
  getWWorkspaceVariablesGetValuePath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/variables/get_value/{path}',
      tags: ['variable'],
      summary: 'get variable value',
      successDescription: 'variable',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        allow_cache: z.stringbool().exactOptional(),
      }),
    )
    .output(z.string()),
  getWWorkspaceVariablesExistsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/variables/exists/{path}',
      tags: ['variable'],
      summary: 'does variable exists at path',
      successDescription: 'variable',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean()),
  getWWorkspaceVariablesList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/variables/list',
      tags: ['variable'],
      summary: 'list variables',
      successDescription: 'variable list',
    })
    .input(
      z.object({
        workspace: z.string(),
        path_start: z.string().exactOptional(),
        path: z.string().exactOptional(),
        description: z.string().exactOptional(),
        value: z.string().exactOptional(),
        broad_filter: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(ListableVariableSchema)),
  getWWorkspaceVariablesListContextual: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/variables/list_contextual',
      tags: ['variable'],
      summary: 'list contextual variables',
      successDescription: 'contextual variable list',
    })
    .input(z.object({ workspace: z.string() }))
    .output(z.array(ContextualVariableSchema)),
  getWWorkspaceWorkspacesGetSecondaryStorageNames: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/get_secondary_storage_names',
      tags: ['setting'],
      summary: 'get secondary storage names',
      successDescription: 'status',
    })
    .input(
      z.object({
        workspace: z.string(),
        include_default: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.array(z.string())),
  getWWorkspaceWorkspacesCriticalAlerts: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/critical_alerts',
      tags: ['setting'],
      summary: 'Get all critical alerts for this workspace',
      successDescription: 'Successfully retrieved all critical alerts',
    })
    .input(
      z.object({
        workspace: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .meta({ description: 'The page number to retrieve (minimum value is 1)' })
          .exactOptional(),
        page_size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(100),
          )
          .default(10)
          .meta({ description: 'Number of alerts per page (maximum is 100)' })
          .exactOptional(),
        acknowledged: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Filter by acknowledgment status; true for acknowledged, false for unacknowledged, and omit for all alerts',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        alerts: z.array(CriticalAlertSchema).exactOptional(),
        total_rows: z
          .int()
          .meta({ description: 'Total number of rows matching the query.', examples: [100] })
          .exactOptional(),
        total_pages: z
          .int()
          .meta({ description: 'Total number of pages based on the page size.', examples: [10] })
          .exactOptional(),
      }),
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
      z.object({
        workspace: z.string(),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.string().meta({ examples: ['Critical alert acknowledged'] })),
  postWWorkspaceWorkspacesCriticalAlertsAcknowledgeAll: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/critical_alerts/acknowledge_all',
      tags: ['setting'],
      summary: 'Acknowledge all unacknowledged critical alerts for this workspace',
      successDescription: 'Successfully acknowledged all unacknowledged critical alerts.',
    })
    .input(z.object({ workspace: z.string() }))
    .output(z.string().meta({ examples: ['All unacknowledged critical alerts acknowledged'] })),
  postWWorkspaceWorkspacesCriticalAlertsMute: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/critical_alerts/mute',
      tags: ['setting'],
      summary: 'Mute critical alert UI for this workspace',
      successDescription: 'Successfully updated mute critical alert settings.',
    })
    .input(
      z.object({
        workspace: z.string(),
        mute_critical_alerts: z
          .boolean()
          .meta({ description: 'Whether critical alerts should be muted.', examples: [true] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .string()
        .meta({
          examples: ['Updated mute critical alert UI settings for workspace: workspace_id'],
        }),
    ),
  getWWorkspaceWorkspacesProtectionRules: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/protection_rules',
      tags: ['workspace'],
      summary: 'list all protection rules for a workspace',
      successDescription: 'list of protection rules',
    })
    .input(z.object({ workspace: z.string() }))
    .output(z.array(ProtectionRulesetSchema)),
  postWWorkspaceWorkspacesProtectionRules: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/protection_rules',
      tags: ['workspace'],
      summary: 'create a new protection rule',
      successDescription: 'protection rule created successfully',
    })
    .input(
      z.object({
        workspace: z.string(),
        name: z
          .string()
          .meta({
            description: 'Unique name for the protection rule',
            examples: ['Production Protection'],
          }),
        rules: ProtectionRulesSchema,
        bypass_groups: RuleBypasserGroupsSchema,
        bypass_users: RuleBypasserUsersSchema,
        fork_role_mapping: ForkRoleMappingSchema.exactOptional(),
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
    .input(z.object({ workspace: z.string() }))
    .output(
      z.array(z.object({ username: z.string(), email: z.string(), groups: z.array(z.string()) })),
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
      z.object({
        workspace: z.string(),
        rule_name: z.string(),
        name: z
          .string()
          .meta({
            description:
              'New name for the rule. Omit, or pass the current name, to leave it unchanged. The reserved `dev_workspace_lock` rule cannot be renamed, nor can another rule be renamed onto it.',
          })
          .exactOptional(),
        rules: ProtectionRulesSchema,
        bypass_groups: RuleBypasserGroupsSchema,
        bypass_users: RuleBypasserUsersSchema,
        fork_role_mapping: ForkRoleMappingSchema.exactOptional(),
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
    .input(z.object({ workspace: z.string(), rule_name: z.string() })),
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
    .input(z.object({ workspace: z.string() }))
    .output(z.array(DeploymentRequestEligibleDeployerSchema)),
  getWWorkspaceDeploymentRequestOpen: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/deployment_request/open',
      tags: ['workspace'],
      summary: 'get the currently open deployment request for this fork',
      successDescription: 'the open request or null if none exists',
    })
    .input(z.object({ workspace: z.string() }))
    .output(DeploymentRequestSchema.nullable()),
  postWWorkspaceDeploymentRequest: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/deployment_request',
      tags: ['workspace'],
      summary: 'create a new deployment request',
      successDescription: 'request created',
    })
    .input(
      z.object({
        workspace: z.string(),
        assignees: z
          .array(z.string())
          .meta({
            description: 'Usernames in the parent workspace. Must be admin or wm_deployers.',
          }),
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
    .input(z.object({ workspace: z.string(), id: z.coerce.bigint().pipe(z.int64()) })),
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
    .input(z.object({ workspace: z.string(), id: z.coerce.bigint().pipe(z.int64()) })),
  postWWorkspaceDeploymentRequestIdComment: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/deployment_request/{id}/comment',
      tags: ['workspace'],
      summary: 'append a comment to an open deployment request',
      successDescription: 'comment created',
    })
    .input(
      z.object({
        workspace: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
        body: z.string(),
        parent_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .exactOptional(),
        anchor_kind: z.string().nullable().exactOptional(),
        anchor_path: z.string().nullable().exactOptional(),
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
      z.object({
        workspace: z.string(),
        events: z.array(
          z.object({
            feature: z.string(),
            kind: z.string(),
            key: z.string().exactOptional(),
            entity_id: z.string().exactOptional(),
            value: z.int().exactOptional(),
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
    .input(z.object({ workspace: z.string() }))
    .output(
      z.object({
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
      z.object({
        workspace: z.string(),
        resource_type: z.enum(['scripts', 'flows', 'apps', 'resources']),
      }),
    )
    .output(z.object({ pruned: z.int() })),
  getWWorkspaceWorkspacesListWsSpecific: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/list_ws_specific',
      tags: ['workspace'],
      summary: 'list all workspace-specific items',
      successDescription: 'list of workspace-specific items',
    })
    .input(z.object({ workspace: z.string() }))
    .output(z.array(z.object({ item_kind: z.string(), path: z.string() }))),
  getWWorkspaceWorkspacesListWsSpecificVersions: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspaces/list_ws_specific_versions',
      tags: ['workspace'],
      summary: 'list workspace ids that have a version of the given item',
      successDescription: 'list of workspace ids that have a version of the item',
    })
    .input(
      z.object({ workspace: z.string(), kind: z.enum(['resource', 'variable']), path: z.string() }),
    )
    .output(z.array(z.string())),
  postWWorkspaceWorkspacesSetWsSpecific: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspaces/set_ws_specific',
      tags: ['workspace'],
      summary: 'mark or unmark an item as workspace-specific',
      successDescription: 'workspace-specific flag updated',
    })
    .input(
      z.object({
        workspace: z.string(),
        item_kind: z.enum(['resource', 'variable']),
        path: z.string(),
        value: z.boolean(),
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
      z.object({
        workspace: z.string(),
        public_app_execution_limit_per_minute: z
          .int()
          .meta({
            description:
              'Rate limit for public app executions per minute per server. NULL or 0 to disable.',
            examples: [100],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.string().meta({ examples: ['Updated public app rate limit for workspace: workspace_id'] }),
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
      z.object({
        client_name: z.string(),
        code: z.string().exactOptional(),
        state: z.string().exactOptional(),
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
    .input(z.object({ workspace: z.string(), code: z.string(), state: z.string() })),
  postOauthConnectSlackCallback: oc
    .route({
      method: 'POST',
      path: '/oauth/connect_slack_callback',
      tags: ['oauth'],
      summary: 'connect slack callback instance',
      successDescription: 'success message',
    })
    .input(z.object({ code: z.string(), state: z.string() })),
  postOauthConnectSlackInstance: oc
    .route({
      method: 'POST',
      path: '/oauth/connect_slack_instance',
      tags: ['oauth'],
      summary: 'connect slack instance (non-interactive; pre-minted bot token)',
      successDescription: 'status',
    })
    .input(
      z.object({
        bot_token: z
          .string()
          .meta({ description: 'xoxb-... bot token obtained at api.slack.com/apps' }),
        team_id: z.string(),
        team_name: z.string(),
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
      z.object({
        client_name: z.string(),
        code: z.string(),
        state: z.string(),
        params: z
          .record(z.string(), z.string())
          .meta({
            description:
              "The callback URL's other query params, which the provider's `connect_fields` may read (QuickBooks' `realmId`)",
          })
          .exactOptional(),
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
      z.object({
        workspace: z.string(),
        refresh_token: z
          .string()
          .meta({
            description:
              'OAuth refresh token. For authorization_code flow, this contains the actual refresh token. For client_credentials flow, this must be set to an empty string.',
          }),
        expires_in: z.int(),
        client: z.string(),
        grant_type: z.string().default('authorization_code').exactOptional(),
        cc_client_id: z
          .string()
          .meta({
            description:
              'OAuth client ID for resource-level credentials (client_credentials flow only)',
          })
          .exactOptional(),
        cc_client_secret: z
          .string()
          .meta({
            description:
              'OAuth client secret for resource-level credentials (client_credentials flow only)',
          })
          .exactOptional(),
        cc_instance: z
          .string()
          .meta({
            description:
              'Instance name for built-in providers whose client-credentials token URL is instance-templated; substituted into the fixed-host registry template server-side (client_credentials flow only). The token URL is never caller-supplied.',
          })
          .exactOptional(),
        cc_token_url: z
          .string()
          .meta({
            description:
              'Bring-your-own token endpoint override (client_credentials flow only). Only honored together with cc_client_id/cc_client_secret and mutually exclusive with cc_instance; ignored/rejected on the shared-instance path.',
          })
          .exactOptional(),
        mcp_server_url: z
          .string()
          .meta({ description: 'MCP server URL for MCP OAuth token refresh' })
          .exactOptional(),
        scopes: z
          .array(z.string())
          .meta({
            description: 'OAuth scopes to use for token refresh. Overrides instance-level scopes.',
          })
          .exactOptional(),
        variable: CreateVariableSchema.exactOptional(),
        is_workspace_integration: z
          .boolean()
          .meta({
            description:
              "Issued by the workspace's own OAuth app, with `client` naming its service (google, github, nextcloud).",
          })
          .exactOptional(),
        replace: z
          .boolean()
          .meta({
            description:
              'Reconnect: swap the token and account of the existing variable at variable.path in place, keeping its sharing and description.',
          })
          .exactOptional(),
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
      z.object({
        workspace: z.string(),
        client: z.string(),
        scopes: z.array(z.string()).exactOptional(),
        cc_client_id: z
          .string()
          .meta({
            description:
              "OAuth client ID. Omit to use the credentials configured on the provider's instance OAuth entry.",
          })
          .exactOptional(),
        cc_client_secret: z
          .string()
          .meta({
            description:
              "OAuth client secret. Omit to use the credentials configured on the provider's instance OAuth entry.",
          })
          .exactOptional(),
        cc_instance: z
          .string()
          .meta({
            description:
              'Instance name for built-in providers whose client-credentials token URL is instance-templated; substituted into the fixed-host registry template server-side. The token URL is never caller-supplied.',
          })
          .exactOptional(),
        cc_token_url: z
          .string()
          .meta({
            description:
              'Bring-your-own token endpoint override. Only honored together with cc_client_id/cc_client_secret and mutually exclusive with cc_instance; rejected on the shared-instance path.',
          })
          .exactOptional(),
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
      z.object({
        workspace: z.string(),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        path: z.string(),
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
      z.object({
        workspace: z.string(),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
    .input(z.object({ workspace: z.string() })),
  postWWorkspaceOauthDisconnectTeams: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/oauth/disconnect_teams',
      tags: ['oauth'],
      summary: 'disconnect teams',
      successDescription: 'disconnected teams',
    })
    .input(z.object({ workspace: z.string() })),
  getOauthListLogins: oc
    .route({
      method: 'GET',
      path: '/oauth/list_logins',
      tags: ['oauth'],
      summary: 'list oauth logins',
      successDescription: 'list of oauth and saml login clients',
    })
    .output(
      z.object({
        oauth: z.array(z.object({ type: z.string(), display_name: z.string().exactOptional() })),
        saml: z.string().exactOptional(),
        auto_login: z
          .string()
          .meta({ description: 'provider type to auto-redirect to on login (oauth key or "saml")' })
          .exactOptional(),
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
      z.array(
        z.object({
          name: z.string(),
          supports_client_credentials: z.boolean(),
          supports_authorization_code: z
            .boolean()
            .meta({
              description:
                'The instance entry declares the authorization-code grant, so users can sign in with their own account when has_shared_credentials is also true.',
            }),
          has_shared_credentials: z
            .boolean()
            .meta({
              description:
                'The instance entry holds a client id and secret users can connect with, for sign-in or as a shared service account.',
            }),
          shares_client_credentials: z
            .boolean()
            .meta({
              description:
                "Users may connect as the instance entry's own app with its shared client credentials, with no sign-in.",
            }),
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
    .input(z.object({ client: z.string() }))
    .output(
      z.object({
        extra_params: z.object({}).exactOptional(),
        scopes: z.array(z.string()).exactOptional(),
        grant_types: z.array(z.string()).exactOptional(),
        client_credentials_configured: z
          .boolean()
          .meta({
            description:
              'The instance OAuth entry carries shared client-credentials, so the connect dialog can skip the bring-your-own form and run the exchange server-side',
          })
          .exactOptional(),
      }),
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
      z.object({
        name: z
          .string()
          .meta({ description: 'client name, the key of the entry in the instance OAuth setting' }),
        entry: z
          .object({})
          .meta({ description: 'the entry as stored in the instance OAuth setting' }),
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
      z.object({
        conversation_id: z
          .string()
          .meta({ description: 'The ID of the Teams conversation/activity' }),
        success: z
          .boolean()
          .default(true)
          .meta({ description: 'Used for styling the card conditionally' })
          .exactOptional(),
        text: z.string().meta({ description: 'The message text to be sent in the Teams card' }),
        card_block: z
          .object({})
          .meta({ description: 'The card block to be sent in the Teams card' })
          .exactOptional(),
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
      z.object({
        workspace: z.string(),
        update_if_exists: z.stringbool().exactOptional(),
        skip_ci_tests: z.stringbool().exactOptional(),
        path: z.string().meta({ description: 'The path to the resource' }),
        value: z.any(),
        description: z
          .string()
          .meta({ description: 'The description of the resource' })
          .exactOptional(),
        resource_type: z
          .string()
          .meta({ description: 'The resource_type associated with the resource' }),
        labels: z.array(z.string()).exactOptional(),
        ws_specific: z.boolean().exactOptional(),
        preserve_on_behalf_of: z
          .boolean()
          .meta({
            description:
              "ai_agent only. Keep the identity `value.on_behalf_of` names (`u/<username>`, `g/<group>`) rather than the caller's own. Honoured for admins and members of wm_deployers; otherwise every write of an agent sets it to the caller.",
          })
          .exactOptional(),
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
    .input(z.object({ workspace: z.string(), path: z.string() })),
  deleteWWorkspaceResourcesDeleteBulk: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/resources/delete_bulk',
      tags: ['resource'],
      summary: 'delete resources in bulk',
      successDescription: 'deleted paths',
    })
    .input(z.object({ workspace: z.string(), paths: z.array(z.string()) }))
    .output(z.array(z.string())),
  postWWorkspaceResourcesUpdatePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/resources/update/{path}',
      tags: ['resource'],
      summary: 'update resource',
      successDescription: 'resource updated',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        skip_ci_tests: z.stringbool().exactOptional(),
        description: z
          .string()
          .meta({ description: 'The new description of the resource' })
          .exactOptional(),
        value: z.any().exactOptional(),
        resource_type: z
          .string()
          .meta({ description: 'The new resource_type to be associated with the resource' })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
        ws_specific: z.boolean().exactOptional(),
        preserve_on_behalf_of: z
          .boolean()
          .meta({
            description:
              "ai_agent only. Keep the identity `value.on_behalf_of` names (`u/<username>`, `g/<group>`) rather than the caller's own. Honoured for admins and members of wm_deployers; otherwise every write of an agent sets it to the caller.",
          })
          .exactOptional(),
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
    .input(z.object({ workspace: z.string(), path: z.string(), value: z.any().exactOptional() })),
  getWWorkspaceResourcesHistoryPPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/resources/history/p/{path}',
      tags: ['resource'],
      summary: 'get resource version history',
      successDescription: 'resource version history',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.object({ versions: z.array(ResourceVersionSchema), versioned: z.boolean() })),
  deleteWWorkspaceResourcesHistoryPPath: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/resources/history/p/{path}',
      tags: ['resource'],
      summary: "clear a resource's past versions, keeping only the current value",
      successDescription: 'history cleared',
    })
    .input(z.object({ workspace: z.string(), path: z.string() })),
  getWWorkspaceResourcesHistoryVId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/resources/history/v/{id}',
      tags: ['resource'],
      summary: 'get a single resource version, with its value',
      successDescription: 'resource version',
    })
    .input(z.object({ workspace: z.string(), id: z.coerce.bigint().pipe(z.int64()) }))
    .output(
      z.intersection(
        ResourceVersionSchema,
        z.object({ value: z.any().exactOptional(), missing_references: z.array(z.string()) }),
      ),
    ),
  postWWorkspaceResourcesHistoryRestoreVId: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/resources/history/restore/v/{id}',
      tags: ['resource'],
      summary: 'restore a resource to a previous version',
      successDescription: 'resource restored',
    })
    .input(z.object({ workspace: z.string(), id: z.coerce.bigint().pipe(z.int64()) })),
  getWWorkspaceResourcesGetPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/resources/get/{path}',
      tags: ['resource'],
      summary: 'get resource',
      successDescription: 'resource',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        get_draft: z.stringbool().exactOptional(),
      }),
    )
    .output(z.intersection(ListableResourceSchema, UserDraftOverlaySchema)),
  getWWorkspaceResourcesGetValueInterpolatedPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/resources/get_value_interpolated/{path}',
      tags: ['resource'],
      summary: 'get resource interpolated (variables and resources are fully unrolled)',
      successDescription: 'resource value',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        job_id: z.uuid().exactOptional(),
        allow_cache: z.stringbool().exactOptional(),
      }),
    )
    .output(z.any()),
  getWWorkspaceResourcesGetValuePath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/resources/get_value/{path}',
      tags: ['resource'],
      summary: 'get resource value',
      successDescription: 'resource value',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.any()),
  getWWorkspaceResourcesGitCommitHashPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/resources/git_commit_hash/{path}',
      tags: ['resource'],
      summary: 'get git repository latest commit hash',
      successDescription: 'git commit hash',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        git_ssh_identity: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        commit_hash: z.string().meta({ description: 'Latest commit hash from git ls-remote' }),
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
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean()),
  getWWorkspaceResourcesList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/resources/list',
      tags: ['resource'],
      summary: 'list resources',
      successDescription: 'resource list',
    })
    .input(
      z.object({
        workspace: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        resource_type: z.string().exactOptional(),
        resource_type_exclude: z.string().exactOptional(),
        path_start: z.string().exactOptional(),
        path: z.string().exactOptional(),
        description: z.string().exactOptional(),
        value: z.string().exactOptional(),
        broad_filter: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
        starred_only: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(ListableResourceSchema)),
  getWWorkspaceResourcesListSearch: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/resources/list_search',
      tags: ['resource'],
      summary: 'list resources for search',
      successDescription: 'resource list',
    })
    .input(z.object({ workspace: z.string() }))
    .output(
      z.array(
        z.object({
          path: z.string(),
          value: z
            .string()
            .meta({
              description:
                'pretty-printed JSON rendering of the resource value, capped at 4000 characters — a search preview, not the value itself (use get_value for that)',
            }),
          truncated: z.boolean().meta({ description: 'whether value was cut short by that cap' }),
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
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(
      z.array(
        z.object({
          name: z.string(),
          description: z.string().exactOptional(),
          inputSchema: z.object({}),
          annotations: z
            .object({
              title: z.string().exactOptional(),
              readOnlyHint: z.boolean().exactOptional(),
              destructiveHint: z.boolean().exactOptional(),
              idempotentHint: z.boolean().exactOptional(),
              openWorldHint: z.boolean().exactOptional(),
            })
            .exactOptional(),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        tool: z.string(),
        arguments: z.object({}).exactOptional(),
        read_only: z
          .boolean()
          .meta({
            description:
              "set when the caller ran the tool without asking the user to\nconfirm it; the call is refused unless the server's live\nlisting marks the tool read-only\n",
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        content: z.array(z.object({})).exactOptional(),
        structuredContent: z.object({}).exactOptional(),
        isError: z.boolean().exactOptional(),
      }),
    ),
  getWWorkspaceResourcesListNamesName: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/resources/list_names/{name}',
      tags: ['resource'],
      summary: 'list resource names',
      successDescription: 'resource list names',
    })
    .input(z.object({ workspace: z.string(), name: z.string() }))
    .output(z.array(z.object({ name: z.string(), path: z.string() }))),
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
      z.object({
        workspace: z.string(),
        workspace_id: z.string().exactOptional(),
        name: z.string(),
        schema: z.any().exactOptional(),
        description: z.string().exactOptional(),
        created_by: z.string().exactOptional(),
        edited_at: z.iso.datetime({ offset: true }).exactOptional(),
        format_extension: z.string().exactOptional(),
        is_fileset: z.boolean().exactOptional(),
        display_name: z
          .string()
          .meta({
            description:
              'The name the product goes by, e.g. "Google Sheets" for gsheets. Absent where nobody named the type.',
          })
          .exactOptional(),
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
    .input(z.object({ workspace: z.string() }))
    .output(
      z.record(
        z.string(),
        z.object({
          format_extension: z.string().nullable().exactOptional(),
          is_fileset: z.boolean().exactOptional(),
        }),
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
    .input(z.object({ workspace: z.string(), path: z.string() })),
  postWWorkspaceResourcesTypeUpdatePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/resources/type/update/{path}',
      tags: ['resource'],
      summary: 'update resource_type',
      successDescription: 'resource_type updated',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        schema: z.any().exactOptional(),
        description: z.string().exactOptional(),
        is_fileset: z.boolean().exactOptional(),
        format_extension: z
          .string()
          .nullable()
          .meta({
            description:
              'File extension for a type whose value is one file rather than a set of fields. Omit to leave it unchanged; send null to clear it.',
          })
          .exactOptional(),
        display_name: z
          .string()
          .nullable()
          .meta({
            description:
              'The name the product goes by. Omit to leave it unchanged; send null to clear it.',
          })
          .exactOptional(),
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
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(ResourceTypeSchema),
  getWWorkspaceResourcesTypeExistsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/resources/type/exists/{path}',
      tags: ['resource'],
      summary: 'does resource_type exists',
      successDescription: 'does resource_type exist',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean()),
  getWWorkspaceResourcesTypeList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/resources/type/list',
      tags: ['resource'],
      summary: 'list resource_types',
      successDescription: 'resource_type list',
    })
    .input(z.object({ workspace: z.string() }))
    .output(z.array(ResourceTypeSchema)),
  getWWorkspaceResourcesTypeListnames: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/resources/type/listnames',
      tags: ['resource'],
      summary: 'list resource_types names',
      successDescription: 'resource_type list',
    })
    .input(z.object({ workspace: z.string() }))
    .output(z.array(z.string())),
  getWWorkspaceResourcesTypeResourceCounts: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/resources/type/resource_counts',
      tags: ['resource'],
      summary: "count the workspace's resources per resource type",
      successDescription: 'resource count per resource_type',
    })
    .input(z.object({ workspace: z.string() }))
    .output(z.array(z.object({ resource_type: z.string(), count: z.int() }))),
  getWWorkspaceResourcesTypeHubInfo: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/resources/type/hub/info',
      tags: ['resource'],
      summary: 'list what the hub knows about its resource types',
      successDescription:
        'each hub resource type with its integration and pick count, empty if the hub answers neither read',
    })
    .input(z.object({ workspace: z.string() }))
    .output(
      z.array(
        z.object({
          name: z.string(),
          app: z
            .string()
            .meta({
              description:
                'the integration the resource type belongs to, which is not always its own name',
            }),
          picks: z.int(),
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
    .input(z.object({ workspace: z.string(), name: z.string() }))
    .output(z.object({ success: z.boolean() })),
  getWWorkspaceNpmProxyConfig: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/npm_proxy/config',
      tags: ['npm_proxy'],
      summary: 'get npm proxy configuration',
      successDescription: 'npm proxy configuration',
    })
    .input(z.object({ workspace: z.string() }))
    .output(z.object({ registry_configured: z.boolean() })),
  getWWorkspaceNpmProxyMetadataPackage: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/npm_proxy/metadata/{package}',
      tags: ['npm_proxy'],
      summary: 'get npm package metadata from private registry',
      successDescription: 'package metadata',
    })
    .input(z.object({ workspace: z.string(), package: z.string() }))
    .output(
      z.object({
        tags: z.record(z.string(), z.string()).exactOptional(),
        versions: z.array(z.string()).exactOptional(),
      }),
    ),
  getWWorkspaceNpmProxyResolvePackage: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/npm_proxy/resolve/{package}',
      tags: ['npm_proxy'],
      summary: 'resolve npm package version from private registry',
      successDescription: 'resolved version',
    })
    .input(
      z.object({ workspace: z.string(), package: z.string(), tag: z.string().exactOptional() }),
    )
    .output(z.object({ version: z.string().nullable().exactOptional() })),
  getWWorkspaceNpmProxyFiletreePackageVersion: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/npm_proxy/filetree/{package}/{version}',
      tags: ['npm_proxy'],
      summary: 'get npm package file tree from private registry',
      successDescription: 'package file tree',
    })
    .input(z.object({ workspace: z.string(), package: z.string(), version: z.string() }))
    .output(
      z.object({
        default: z.string().exactOptional(),
        files: z.array(z.object({ name: z.string().exactOptional() })).exactOptional(),
      }),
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
      z.object({
        workspace: z.string(),
        package: z.string(),
        version: z.string(),
        filepath: z.string(),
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
    .input(z.object({ workspace: z.string(), package: z.string(), version: z.string() })),
  getWWorkspaceEmbeddingsQueryResourceTypes: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/embeddings/query_resource_types',
      tags: ['resource'],
      summary: 'query resource types by similarity',
      successDescription: 'resource type details',
    })
    .input(
      z.object({
        workspace: z.string(),
        text: z.string(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.array(z.object({ name: z.string(), score: z.number(), schema: z.any().exactOptional() })),
    ),
  getIntegrationsHubList: oc
    .route({
      method: 'GET',
      path: '/integrations/hub/list',
      tags: ['integration'],
      summary: 'list hub integrations',
      successDescription: 'integrations details',
    })
    .input(z.object({ kind: z.string().exactOptional() }))
    .output(
      z.array(
        z.object({
          name: z.string(),
          documented: z
            .boolean()
            .meta({
              description:
                'whether the integration carries provider knowledge checked against the live API, on top of the resource type and example scripts /integrations/hub/{app}/meta returns for any integration. Absent on a hub predating the flag.',
            })
            .exactOptional(),
          picks: z
            .int()
            .meta({
              description:
                'how often the integration has been picked, absent on a hub that does not count picks',
            })
            .exactOptional(),
          display_name: z
            .string()
            .nullable()
            .meta({
              description:
                'the label the hub curates for the integration, null or absent where it names none',
            })
            .exactOptional(),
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
    .input(z.object({ app: z.string() }))
    .output(
      z.object({
        app: z.string(),
        display_name: z.string(),
        description: z.string().nullable().exactOptional(),
        docs_url: z.string().nullable().exactOptional(),
        curated: z
          .boolean()
          .nullable()
          .meta({
            description:
              'whether the script set was pruned to idiomatic actions rather than generated one per endpoint; null when nobody has assessed it, which is distinct from a stated false',
          })
          .exactOptional(),
        metadata_source: z
          .enum(['curated', 'derived'])
          .meta({
            description:
              'whether the provider knowledge was authored (curated) or inferred from the shipped scripts (derived)',
          })
          .exactOptional(),
        meta: z
          .any()
          .nullable()
          .meta({
            description:
              "the integration's authored meta.json verbatim; the content repo owns its schema, so it is passed through unvalidated",
          })
          .exactOptional(),
        meta_updated_at: z.string().nullable().exactOptional(),
        derived: z
          .object({
            api_hosts: z.array(z.object({ host: z.string(), count: z.number() })),
            style: z.enum(['fetch', 'sdk', 'mixed', 'unknown']),
            languages: z.record(z.string(), z.number()),
            script_counts: z.object({
              total: z.number(),
              by_kind: z.record(z.string(), z.number()),
            }),
            top_scripts: z.array(
              z.object({
                path: z.string(),
                ask_id: z.number().exactOptional(),
                version_id: z.number().exactOptional(),
                summary: z.string(),
                description: z.string().nullable().exactOptional(),
                kind: z.string(),
                language: z.string().nullable().exactOptional(),
                views: z.number().exactOptional(),
                votes: z.number().exactOptional(),
              }),
            ),
          })
          .meta({ description: "facts computed from the integration's shipped scripts" })
          .exactOptional(),
        resource_types: z
          .array(
            z.object({
              id: z.number().exactOptional(),
              name: z.string(),
              description: z.string().nullable().exactOptional(),
              schema: z
                .any()
                .meta({
                  description:
                    "the resource type's JSON schema; the hub stores it as text and returns it as a JSON string, so a client must be ready for either that or an object",
                }),
            }),
          )
          .exactOptional(),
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
      z.object({
        flows: z
          .array(
            z.object({
              id: z.number(),
              flow_id: z.number(),
              summary: z.string(),
              apps: z.array(z.string()),
              approved: z.boolean(),
              votes: z.number(),
            }),
          )
          .exactOptional(),
      }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ flow: OpenFlowSchema.exactOptional() })),
  getAppsHubList: oc
    .route({
      method: 'GET',
      path: '/apps/hub/list',
      tags: ['app'],
      summary: 'list all hub apps',
      successDescription: 'hub apps list',
    })
    .output(
      z.object({
        apps: z
          .array(
            z.object({
              id: z.number(),
              app_id: z.number(),
              summary: z.string(),
              apps: z.array(z.string()),
              approved: z.boolean(),
              votes: z.number(),
            }),
          )
          .exactOptional(),
      }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ app: z.object({ summary: z.string(), value: z.any() }) })),
  getAppsHubGetRawId: oc
    .route({
      method: 'GET',
      path: '/apps/hub/get_raw/{id}',
      tags: ['app'],
      summary: 'get hub raw app by id',
      successDescription: 'raw app',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ app: z.object({ summary: z.string(), value: z.any() }) })),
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
    .input(z.object({ custom_path: z.string() }))
    .output(GuestEntrySchema),
  getAppsUPublicAppByCustomPathCustomPath: oc
    .route({
      method: 'GET',
      path: '/apps_u/public_app_by_custom_path/{custom_path}',
      tags: ['app'],
      summary: 'get public app by custom path',
      successDescription: 'app details',
    })
    .input(z.object({ custom_path: z.string() }))
    .output(
      z.intersection(
        AppWithLastVersionSchema,
        z.object({ workspace_id: z.string().exactOptional() }),
      ),
    ),
  getAppsUEmbedTokenByCustomPathCustomPath: oc
    .route({
      method: 'GET',
      path: '/apps_u/embed_token_by_custom_path/{custom_path}',
      tags: ['app'],
      summary: 'get app embed token by custom path',
      successDescription: 'embed token',
    })
    .input(z.object({ custom_path: z.string(), sdk_consent: z.stringbool().exactOptional() }))
    .output(EmbedTokenResponseSchema),
  getScriptsHubGetPath: oc
    .route({
      method: 'GET',
      path: '/scripts/hub/get/{path}',
      tags: ['script'],
      summary: 'get hub script content by path',
      successDescription: 'script details',
    })
    .input(z.object({ path: z.string() })),
  getScriptsHubGetFullPath: oc
    .route({
      method: 'GET',
      path: '/scripts/hub/get_full/{path}',
      tags: ['script'],
      summary: 'get full hub script by path',
      successDescription: 'script details',
    })
    .input(z.object({ path: z.string() }))
    .output(
      z.object({
        content: z.string(),
        lockfile: z.string().exactOptional(),
        schema: z.any().exactOptional(),
        language: z.string(),
        summary: z.string().exactOptional(),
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
    .input(z.object({ path: z.string() }))
    .output(z.object({ success: z.boolean() })),
  getScriptsHubTop: oc
    .route({
      method: 'GET',
      path: '/scripts/hub/top',
      tags: ['script'],
      summary: 'get top hub scripts',
      successDescription: 'hub scripts list',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        app: z.string().exactOptional(),
        kind: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        asks: z
          .array(
            z.object({
              id: z.number(),
              ask_id: z.number(),
              summary: z.string(),
              description: z.string().nullable().exactOptional(),
              app: z.string(),
              version_id: z.number(),
              kind: HubScriptKindSchema,
              votes: z.number(),
              views: z.number(),
            }),
          )
          .exactOptional(),
      }),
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
      z.object({
        text: z.string(),
        kind: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        app: z.string().exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          ask_id: z.number(),
          id: z.number(),
          version_id: z.number(),
          summary: z.string(),
          description: z.string().exactOptional(),
          app: z.string(),
          kind: HubScriptKindSchema,
          score: z.number(),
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
    .input(z.object({ workspace: z.string() }))
    .output(z.array(z.object({ path: z.string(), content: z.string() }))),
  getWWorkspaceScriptsList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/scripts/list',
      tags: ['script'],
      summary: 'list all scripts',
      successDescription: 'All scripts',
    })
    .input(
      z.object({
        workspace: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        order_desc: z.stringbool().exactOptional(),
        created_by: z.string().exactOptional(),
        path_start: z.string().exactOptional(),
        path_exact: z.string().exactOptional(),
        first_parent_hash: z.string().exactOptional(),
        last_parent_hash: z.string().exactOptional(),
        parent_hash: z.string().exactOptional(),
        show_archived: z.stringbool().exactOptional(),
        include_without_main: z.stringbool().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
        is_template: z.stringbool().exactOptional(),
        kinds: z.string().exactOptional(),
        starred_only: z.stringbool().exactOptional(),
        with_deployment_msg: z.stringbool().exactOptional(),
        languages: z.string().exactOptional(),
        without_description: z.stringbool().exactOptional(),
        dedicated_worker: z.stringbool().exactOptional(),
        label: z.string().exactOptional(),
      }),
    )
    .output(z.array(ListableScriptSchema)),
  getWWorkspaceScriptsListPaths: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/scripts/list_paths',
      tags: ['script'],
      summary: 'list all scripts paths',
      successDescription: 'list of script paths',
    })
    .input(z.object({ workspace: z.string() })),
  getWWorkspaceDraftsList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/drafts/list',
      tags: ['draft'],
      summary: 'list every draft the current user has in this workspace, across all kinds',
      successDescription: "the user's drafts",
    })
    .input(
      z.object({
        workspace: z.string(),
        all_users: z.stringbool().exactOptional(),
        compare_to_workspace: z.string().exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          kind: UserDraftItemKindSchema,
          path: z.string(),
          summary: z
            .string()
            .meta({
              description:
                "Best-effort, read from the draft JSON's `summary` field when the editor shape carries one, or its `description` for an agent's draft.",
            })
            .exactOptional(),
          draft_path: z
            .string()
            .meta({
              description:
                "User-typed friendly path from the draft JSON's `draft_path`, when set and different from the storage path (e.g. a never-deployed item parked at `u/{user}/draft_{uuid}`).",
            })
            .exactOptional(),
          resource_type: z
            .string()
            .meta({
              description:
                "A `resource` draft's type, the deployed row's when there is one, else the one the draft names. `ai_agent` marks an agent's draft.",
            })
            .exactOptional(),
          draft_only: z
            .boolean()
            .meta({
              description:
                'No deployed counterpart exists at this path — the draft is the whole item.',
            }),
          legacy_draft: z
            .boolean()
            .meta({
              description:
                'The listed draft is a legacy workspace-level row (email NULL) predating the per-user drafts migration. Only true when no per-user draft exists at this path.',
            }),
          created_at: z.iso.datetime({ offset: true }),
          can_write: z
            .boolean()
            .meta({
              description:
                'Whether the current user may deploy/discard this draft (same check the deploy/discard endpoints enforce).',
            }),
          mine: z
            .boolean()
            .meta({
              description:
                "The row belongs to the current user (own draft or the legacy no-owner row) and is therefore actionable. Always true in the default listing; with `all_users=true`, other users' rows are false (view-only).",
            }),
          unchanged_from_parent: z
            .boolean()
            .meta({
              description:
                "Only present when `compare_to_workspace` was passed. True when this draft is identical to the parent's draft at the same path/kind/owner (cloned in on fork and never edited here).",
            })
            .exactOptional(),
          draft_users: z
            .array(z.object({ username: z.string().nullable().exactOptional() }))
            .meta({
              description:
                "Draft authors at this (path, kind) — the legacy NULL-email row surfaced as a null username.\nPopulated only for the shared full-page-editor kinds (script/flow/app/raw_app); omitted for\ndrawer kinds, which keep their drafts private. Feeds the Draft badge's owner-avatar circles.\n",
            })
            .exactOptional(),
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
      z.object({
        workspace: z.string(),
        kind: UserDraftItemKindSchema,
        path: z.string(),
        username: z.string().exactOptional(),
      }),
    )
    .output(z.object({ value: z.any(), created_at: z.iso.datetime({ offset: true }) })),
  getWWorkspaceDraftsGetOwnKindPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/drafts/get_own/{kind}/{path}',
      tags: ['draft'],
      summary: "fetch the current user's own draft content at a path (any kind)",
      successDescription: "the user's draft content, or null when none exists",
    })
    .input(z.object({ workspace: z.string(), kind: UserDraftItemKindSchema, path: z.string() }))
    .output(z.object({ value: z.any(), created_at: z.iso.datetime({ offset: true }) }).nullable()),
  postWWorkspaceDraftsUpdateKindPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/drafts/update/{kind}/{path}',
      tags: ['draft'],
      summary: "upsert (or clear) the current user's draft at a path",
      successDescription: 'save result',
    })
    .input(
      z.object({
        workspace: z.string(),
        kind: UserDraftItemKindSchema,
        path: z.string(),
        value: z
          .any()
          .nullable()
          .meta({
            description:
              'Draft content to save. `null` (or omitted) signals a delete — the row is removed under the same conflict rules.',
          })
          .exactOptional(),
        last_sync: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "Server timestamp of the client's last known sync for this draft. Omit on first save.",
          })
          .exactOptional(),
        force: z
          .boolean()
          .meta({ description: 'Skip the conflict check and overwrite the server copy.' })
          .exactOptional(),
        legacy: z
          .boolean()
          .meta({
            description:
              "Delete-only. Target the legacy workspace-level row (email NULL) instead of the current user's row. Used to discard a legacy draft from the review page.",
          })
          .exactOptional(),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "Upsert-only override for the stored creation timestamp. Normal saves omit it (stamped server-side); the localStorage→DB migration passes the draft's original write time so migrated drafts keep their age.",
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z.enum(['saved', 'conflict']),
        current_timestamp: z.iso.datetime({ offset: true }),
        path: z
          .string()
          .meta({
            description:
              '`saved` only, upsert or delete: where the write landed. Differs from the URL path when the item had moved away from it; the editor follows it there. Absent when a delete found nothing to remove and the caller cannot read the path it moved to.',
          })
          .exactOptional(),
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
      z.object({
        workspace: z.string(),
        kind: UserDraftItemKindSchema,
        path: z.string(),
        username: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        kind: z.enum(['script', 'flow', 'app', 'raw_app']),
        path: z.string(),
        new_path: z.string(),
        summary: z
          .string()
          .meta({ description: "Also restate the draft's summary." })
          .exactOptional(),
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
      z.object({
        workspace: z.string(),
        target_workspace: z.string().exactOptional(),
        items: z.array(DraftItemRefSchema),
        remove_from_source: z.boolean().exactOptional(),
        replace_existing: z
          .boolean()
          .meta({
            description:
              "Overwrite the user's own drafts of `items` already in the target instead of returning them as conflicts.",
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        copied: z.array(DraftItemRefSchema),
        removed: z.array(DraftItemRefSchema),
        conflicts: z.array(DraftItemRefSchema),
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
      z.object({
        workspace: z.string(),
        kind: UserDraftItemKindSchema,
        path: z.string(),
        action: z
          .enum(['delete', 'assign_to_self'])
          .meta({ description: 'delete the legacy draft, or take ownership of it.' }),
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
      z.object({
        workspace: z.string(),
        skip_ci_tests: z.stringbool().exactOptional(),
        path: z.string(),
        parent_hash: z
          .string()
          .meta({
            description:
              "The hash of the version this one supersedes: deploying with it archives that version and chains the new one onto its history, and a `path` differing from the superseded version's moves the script there.",
          })
          .exactOptional(),
        auto_parent: z
          .boolean()
          .meta({
            description:
              'When true, the backend resolves the parent to the current deployed head for this path within the transaction (ignoring parent_hash), instead of failing with a "lineage must be linear" error when the supplied parent_hash is stale.',
          })
          .exactOptional(),
        summary: z.string(),
        description: z.string().exactOptional(),
        content: z.string(),
        schema: z
          .object({})
          .meta({
            description:
              "JSON Schema of the arguments of `main`, which is what a run form and an MCP tool offer. Omitted (or `{}`), it is inferred from `content` for TypeScript, Python, Go, Bash, PowerShell, SQL, GraphQL and Ansible scripts. For other languages, or code that does not parse, a new script gets none. A new version of an existing script also keeps what the previous version's schema says about each argument, or that whole schema when nothing can be inferred. A dbt script always takes its schema from its descriptor, whatever is sent.",
          })
          .exactOptional(),
        is_template: z.boolean().exactOptional(),
        lock: z.string().exactOptional(),
        language: ScriptLangSchema,
        kind: z
          .enum(['script', 'failure', 'trigger', 'command', 'approval', 'preprocessor'])
          .exactOptional(),
        tag: z.string().exactOptional(),
        envs: z.array(z.string()).exactOptional(),
        concurrent_limit: z.int().exactOptional(),
        concurrency_time_window_s: z.int().exactOptional(),
        on_concurrency_limit: z
          .enum(['queue', 'fail'])
          .meta({
            description:
              'What a run does when its concurrency limit is reached when a worker picks it up. `queue` (default) re-queues it to a later slot, `fail` ends it immediately as failed.',
          })
          .exactOptional(),
        cache_ttl: z.number().exactOptional(),
        cache_ignore_s3_path: z.boolean().exactOptional(),
        dedicated_worker: z.boolean().exactOptional(),
        ws_error_handler_muted: z.boolean().exactOptional(),
        priority: z.int().exactOptional(),
        restart_unless_cancelled: z.boolean().exactOptional(),
        timeout: z.int().exactOptional(),
        delete_after_secs: z
          .int()
          .meta({
            description:
              "If set, delete the job's args, result and logs after this many seconds following job completion",
          })
          .exactOptional(),
        deployment_message: z.string().exactOptional(),
        concurrency_key: z.string().exactOptional(),
        debounce_key: z.string().exactOptional(),
        debounce_delay_s: z.int().exactOptional(),
        debounce_args_to_accumulate: z.array(z.string()).exactOptional(),
        max_total_debouncing_time: z.int().exactOptional(),
        max_total_debounces_amount: z.int().exactOptional(),
        visible_to_runner_only: z.boolean().exactOptional(),
        auto_kind: z.string().exactOptional(),
        codebase: z.string().exactOptional(),
        has_preprocessor: z.boolean().exactOptional(),
        on_behalf_of_email: z.string().exactOptional(),
        on_behalf_of: z
          .string()
          .meta({
            description:
              'Authorization identity to run as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. Supply this or on_behalf_of_email; when only the address is given it is resolved to the account it names, and an address naming nobody is rejected. A pair that disagrees is rejected.',
          })
          .exactOptional(),
        preserve_on_behalf_of: z
          .boolean()
          .meta({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of_email / on_behalf_of pair instead of overwriting it with the caller's own identity.",
          })
          .exactOptional(),
        assets: z
          .array(
            z.object({
              path: z.string(),
              kind: AssetKindSchema,
              access_type: z.enum(['r', 'w', 'rw']).exactOptional(),
              alt_access_type: z.enum(['r', 'w', 'rw']).exactOptional(),
            }),
          )
          .exactOptional(),
        modules: z
          .record(z.string(), ScriptModuleSchema)
          .nullable()
          .meta({ description: 'Additional script modules keyed by relative file path' })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
        job_token_scopes: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job. Omitting the field keeps the deployed value; null clears it.',
          })
          .exactOptional(),
        skip_draft_deletion: z
          .boolean()
          .meta({
            description:
              'When true (set by the CLI / git sync), deploying this script does not delete an existing user draft at the same path.',
          })
          .exactOptional(),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        skip_ci_tests: z.stringbool().exactOptional(),
        parent_hash: z
          .string()
          .meta({
            description:
              "The hash of the version this one supersedes: deploying with it archives that version and chains the new one onto its history, and a `path` differing from the superseded version's moves the script there.",
          })
          .exactOptional(),
        auto_parent: z
          .boolean()
          .meta({
            description:
              'When true, the backend resolves the parent to the current deployed head for this path within the transaction (ignoring parent_hash), instead of failing with a "lineage must be linear" error when the supplied parent_hash is stale.',
          })
          .exactOptional(),
        summary: z.string(),
        description: z.string().exactOptional(),
        content: z.string(),
        schema: z
          .object({})
          .meta({
            description:
              "JSON Schema of the arguments of `main`, which is what a run form and an MCP tool offer. Omitted (or `{}`), it is inferred from `content` for TypeScript, Python, Go, Bash, PowerShell, SQL, GraphQL and Ansible scripts. For other languages, or code that does not parse, a new script gets none. A new version of an existing script also keeps what the previous version's schema says about each argument, or that whole schema when nothing can be inferred. A dbt script always takes its schema from its descriptor, whatever is sent.",
          })
          .exactOptional(),
        is_template: z.boolean().exactOptional(),
        lock: z.string().exactOptional(),
        language: ScriptLangSchema,
        kind: z
          .enum(['script', 'failure', 'trigger', 'command', 'approval', 'preprocessor'])
          .exactOptional(),
        tag: z.string().exactOptional(),
        envs: z.array(z.string()).exactOptional(),
        concurrent_limit: z.int().exactOptional(),
        concurrency_time_window_s: z.int().exactOptional(),
        on_concurrency_limit: z
          .enum(['queue', 'fail'])
          .meta({
            description:
              'What a run does when its concurrency limit is reached when a worker picks it up. `queue` (default) re-queues it to a later slot, `fail` ends it immediately as failed.',
          })
          .exactOptional(),
        cache_ttl: z.number().exactOptional(),
        cache_ignore_s3_path: z.boolean().exactOptional(),
        dedicated_worker: z.boolean().exactOptional(),
        ws_error_handler_muted: z.boolean().exactOptional(),
        priority: z.int().exactOptional(),
        restart_unless_cancelled: z.boolean().exactOptional(),
        timeout: z.int().exactOptional(),
        delete_after_secs: z
          .int()
          .meta({
            description:
              "If set, delete the job's args, result and logs after this many seconds following job completion",
          })
          .exactOptional(),
        deployment_message: z.string().exactOptional(),
        concurrency_key: z.string().exactOptional(),
        debounce_key: z.string().exactOptional(),
        debounce_delay_s: z.int().exactOptional(),
        debounce_args_to_accumulate: z.array(z.string()).exactOptional(),
        max_total_debouncing_time: z.int().exactOptional(),
        max_total_debounces_amount: z.int().exactOptional(),
        visible_to_runner_only: z.boolean().exactOptional(),
        auto_kind: z.string().exactOptional(),
        codebase: z.string().exactOptional(),
        has_preprocessor: z.boolean().exactOptional(),
        on_behalf_of_email: z.string().exactOptional(),
        on_behalf_of: z
          .string()
          .meta({
            description:
              'Authorization identity to run as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. Supply this or on_behalf_of_email; when only the address is given it is resolved to the account it names, and an address naming nobody is rejected. A pair that disagrees is rejected.',
          })
          .exactOptional(),
        preserve_on_behalf_of: z
          .boolean()
          .meta({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of_email / on_behalf_of pair instead of overwriting it with the caller's own identity.",
          })
          .exactOptional(),
        assets: z
          .array(
            z.object({
              path: z.string(),
              kind: AssetKindSchema,
              access_type: z.enum(['r', 'w', 'rw']).exactOptional(),
              alt_access_type: z.enum(['r', 'w', 'rw']).exactOptional(),
            }),
          )
          .exactOptional(),
        modules: z
          .record(z.string(), ScriptModuleSchema)
          .nullable()
          .meta({ description: 'Additional script modules keyed by relative file path' })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
        job_token_scopes: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job. Omitting the field keeps the deployed value; null clears it.',
          })
          .exactOptional(),
        skip_draft_deletion: z
          .boolean()
          .meta({
            description:
              'When true (set by the CLI / git sync), deploying this script does not delete an existing user draft at the same path.',
          })
          .exactOptional(),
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
    .input(
      z.object({ workspace: z.string(), path: z.string(), muted: z.boolean().exactOptional() }),
    ),
  getWorkersCustomTags: oc
    .route({
      method: 'GET',
      path: '/workers/custom_tags',
      tags: ['worker'],
      summary:
        'get all instance custom tags (tags are used to dispatch jobs to different worker groups)',
      successDescription: 'list of custom tags',
    })
    .input(z.object({ show_workspace_restriction: z.stringbool().exactOptional() }))
    .output(z.array(z.string())),
  getWWorkspaceWorkersCustomTags: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workers/custom_tags',
      tags: ['worker'],
      summary: 'get custom tags available for this workspace',
      successDescription: 'list of custom tags for workspace',
    })
    .input(z.object({ workspace: z.string() }))
    .output(z.array(z.string())),
  getWorkersGetDefaultTags: oc
    .route({
      method: 'GET',
      path: '/workers/get_default_tags',
      tags: ['worker'],
      summary: 'get all instance default tags',
      successDescription: 'list of default tags',
    })
    .output(z.array(z.string())),
  getWorkersIsDefaultTagsPerWorkspace: oc
    .route({
      method: 'GET',
      path: '/workers/is_default_tags_per_workspace',
      tags: ['worker'],
      summary: 'is default tags per workspace',
      successDescription: 'is the default tags per workspace',
    })
    .output(z.boolean()),
  getWorkersDevWorkspaceIsolation: oc
    .route({
      method: 'GET',
      path: '/workers/dev_workspace_isolation',
      tags: ['worker'],
      summary: 'get whether the jobs of dev workspaces and forks run on their own worker groups',
      successDescription: 'dev workspace isolation',
    })
    .output(
      z.object({
        enabled: z
          .boolean()
          .meta({
            description: 'whether new jobs of dev workspaces and forks are queued on suffixed tags',
          }),
        suffix: z
          .string()
          .meta({
            description:
              'the suffix of those tags, which worker groups serving dev workspaces listen with',
          }),
        skip_non_dev_forks: z
          .boolean()
          .meta({
            description:
              "whether forks of a workspace that is not a dev workspace, nor under one, run on their parent's workers instead",
          }),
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
      z.object({
        workspace: z.string(),
        workspace_id: z
          .string()
          .meta({ description: 'must equal the workspace in the request path' }),
        language: ScriptLangSchema,
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        content: z.string(),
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
      z.object({
        workspace: z.string(),
        language: ScriptLangSchema,
        name: z.string().exactOptional(),
      }),
    )
    .output(z.any()),
  postWWorkspaceWorkspaceDependenciesDeleteLanguage: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/workspace_dependencies/delete/{language}',
      tags: ['workspace_dependencies'],
      summary: 'delete workspace dependencies (require admin)',
      successDescription: 'result',
    })
    .input(
      z.object({
        workspace: z.string(),
        language: ScriptLangSchema,
        name: z.string().exactOptional(),
      }),
    )
    .output(z.any()),
  getWWorkspaceWorkspaceDependenciesList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspace_dependencies/list',
      tags: ['workspace_dependencies'],
      summary: 'list all workspace dependencies',
      successDescription: 'All workspace dependencies',
    })
    .input(z.object({ workspace: z.string() }))
    .output(z.array(WorkspaceDependenciesSchema)),
  getWWorkspaceWorkspaceDependenciesGetLatestLanguage: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/workspace_dependencies/get_latest/{language}',
      tags: ['workspace_dependencies'],
      summary: 'get latest workspace dependencies by language and name',
      successDescription: 'Latest workspace dependencies',
    })
    .input(
      z.object({
        workspace: z.string(),
        language: ScriptLangSchema,
        name: z.string().exactOptional(),
      }),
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
    .input(z.object({ workspace: z.string(), path: z.string() })),
  postWWorkspaceScriptsArchiveHHash: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/scripts/archive/h/{hash}',
      tags: ['script'],
      summary: 'archive script by hash',
      successDescription: 'script details',
    })
    .input(z.object({ workspace: z.string(), hash: z.string() }))
    .output(ScriptSchema),
  postWWorkspaceScriptsDeleteHHash: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/scripts/delete/h/{hash}',
      tags: ['script'],
      summary: 'delete script by hash (erase content but keep hash, require admin)',
      successDescription: 'script details',
    })
    .input(z.object({ workspace: z.string(), hash: z.string() }))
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        keep_captures: z.stringbool().exactOptional(),
      }),
    )
    .output(z.string()),
  deleteWWorkspaceScriptsDeleteBulk: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/scripts/delete_bulk',
      tags: ['script'],
      summary: 'delete scripts in bulk',
      successDescription: 'deleted paths',
    })
    .input(z.object({ workspace: z.string(), paths: z.array(z.string()) }))
    .output(z.array(z.string())),
  getWWorkspaceScriptsGetPPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/scripts/get/p/{path}',
      tags: ['script'],
      summary: 'get script by path',
      successDescription: 'script details',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        with_starred_info: z.stringbool().exactOptional(),
        get_draft: z.stringbool().exactOptional(),
      }),
    )
    .output(z.intersection(ScriptSchema, UserDraftOverlaySchema)),
  getWWorkspaceScriptsGetTriggersCountPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/scripts/get_triggers_count/{path}',
      tags: ['script'],
      summary: 'get triggers count of script',
      successDescription: 'triggers count',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(TriggersCountSchema),
  getWWorkspaceScriptsListTokensPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/scripts/list_tokens/{path}',
      tags: ['script'],
      summary: 'get tokens with script scope',
      successDescription: 'tokens list',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.array(TruncatedTokenSchema)),
  getWWorkspaceScriptsHistoryPPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/scripts/history/p/{path}',
      tags: ['script'],
      summary: 'get history of a script by path',
      successDescription: 'script history',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(ScriptHistorySchema)),
  getWWorkspaceScriptsListPathsFromWorkspaceRunnablePath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/scripts/list_paths_from_workspace_runnable/{path}',
      tags: ['script'],
      summary: 'list script paths using provided script as a relative import',
      successDescription: 'list of script paths',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.array(z.string())),
  getWWorkspaceScriptsGetLatestVersionPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/scripts/get_latest_version/{path}',
      tags: ['script'],
      summary: "get scripts's latest version (hash)",
      successDescription: 'Script version/hash',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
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
      z.object({
        workspace: z.string(),
        hash: z.string(),
        path: z.string(),
        deployment_msg: z.string().exactOptional(),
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
    .input(z.object({ workspace: z.string() }))
    .output(
      z.array(
        z.object({
          path: z.string(),
          language: z.enum([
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
          workspace_dep_names: z.array(z.string()),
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
    .input(z.object({ workspace: z.string(), path: z.string() })),
  getScriptsUTokenedRawWorkspaceTokenPath: oc
    .route({
      method: 'GET',
      path: '/scripts_u/tokened_raw/{workspace}/{token}/{path}',
      tags: ['script'],
      summary:
        'raw script by path with a token (mostly used by lsp to be used with import maps to resolve scripts)',
      successDescription: 'script content',
    })
    .input(z.object({ workspace: z.string(), token: z.string(), path: z.string() })),
  getWWorkspaceScriptsExistsPPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/scripts/exists/p/{path}',
      tags: ['script'],
      summary: 'exists script by path',
      successDescription: 'does it exists',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean()),
  getWWorkspaceScriptsGetHHash: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/scripts/get/h/{hash}',
      tags: ['script'],
      summary: 'get script by hash',
      successDescription: 'script details',
    })
    .input(
      z.object({
        workspace: z.string(),
        hash: z.string(),
        with_starred_info: z.stringbool().exactOptional(),
        authed: z.stringbool().exactOptional(),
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
    .input(z.object({ workspace: z.string(), path: z.string() })),
  getWWorkspaceScriptsDeploymentStatusHHash: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/scripts/deployment_status/h/{hash}',
      tags: ['script'],
      summary: 'get script deployment status',
      successDescription: 'script details',
    })
    .input(z.object({ workspace: z.string(), hash: z.string() }))
    .output(
      z.object({
        lock: z.string().exactOptional(),
        lock_error_logs: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
      }),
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
      z.object({
        workspace: z.string(),
        kind: z.enum(['script', 'flow', 'resource']),
        path: z.string(),
      }),
    )
    .output(z.array(CiTestResultSchema)),
  postWWorkspaceScriptsCiTestResultsBatch: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/scripts/ci_test_results_batch',
      tags: ['script'],
      summary: 'get CI test results for multiple items',
      successDescription: 'CI test results by item key',
    })
    .input(
      z.object({
        workspace: z.string(),
        items: z.array(
          z.object({ path: z.string(), kind: z.enum(['script', 'flow', 'resource']) }),
        ),
      }),
    )
    .output(z.record(z.string(), z.array(CiTestResultSchema))),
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
      z.object({
        workspace: z.string(),
        items: z.array(
          z.object({ path: z.string(), kind: z.enum(['script', 'flow', 'resource']) }),
        ),
        ignore_pending: z.boolean().exactOptional(),
      }),
    )
    .output(z.object({ pending: z.array(z.string()), job_ids: z.array(z.uuid()) })),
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
      z.object({
        workspace: z.string(),
        language: ScriptLangSchema,
        content: z.string(),
        path: z
          .string()
          .meta({
            description:
              "The script's path. A `// materialize` that names no table writes the\ntable named after the script, so without it such a target is not checked.\n",
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ warnings: z.array(ContractWarningSchema) })),
  postWWorkspaceScriptsRawTempStore: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/scripts/raw_temp/store',
      tags: ['script'],
      summary: 'store raw script content temporarily for CLI lock generation',
      successDescription: 'hash of stored content',
    })
    .input(z.object({ workspace: z.string() }))
    .output(z.string()),
  postWWorkspaceScriptsRawTempDiff: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/scripts/raw_temp/diff',
      tags: ['script'],
      summary: 'diff local script hashes against deployed versions',
      successDescription: 'list of paths that differ from deployed versions',
    })
    .input(
      z.object({
        workspace: z.string(),
        scripts: z
          .record(z.string(), z.string())
          .meta({ description: 'map of script path to SHA256 content hash' }),
        workspace_deps: z
          .array(
            z.object({
              path: z.string().meta({ description: 'CLI path (e.g. dependencies/package.json)' }),
              language: ScriptLangSchema,
              name: z
                .string()
                .meta({ description: 'named workspace dependency (null for default)' })
                .exactOptional(),
              hash: z.string().meta({ description: 'SHA256 content hash' }),
            }),
          )
          .meta({ description: 'workspace dependencies to diff' })
          .exactOptional(),
      }),
    )
    .output(z.array(z.string())),
  postWWorkspaceJobsListSelectedJobGroups: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/list_selected_job_groups',
      tags: ['job'],
      summary: 'list selected jobs script/flow schemas grouped by (kind, path)',
      successDescription: 'result',
    })
    .input(z.object({ workspace: z.string() })),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        scheduled_for: z.iso.datetime({ offset: true }).exactOptional(),
        scheduled_in_secs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip_preprocessor: z.stringbool().exactOptional(),
        parent_job: z.uuid().exactOptional(),
        tag: z.string().exactOptional(),
        cache_ttl: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        retry: z.string().exactOptional(),
        invisible_to_owner: z.stringbool().exactOptional(),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        parent_job: z.uuid().exactOptional(),
        tag: z.string().exactOptional(),
        cache_ttl: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        include_header: z.string().exactOptional(),
        queue_limit: z.string().exactOptional(),
        payload: z.string().exactOptional(),
        skip_preprocessor: z.stringbool().exactOptional(),
      }),
    )
    .output(z.any()),
  postWWorkspaceJobsRunWaitResultPPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/run_wait_result/p/{path}',
      tags: ['job'],
      summary: 'run script by path',
      successDescription: 'job result',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        parent_job: z.uuid().exactOptional(),
        tag: z.string().exactOptional(),
        cache_ttl: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        include_header: z.string().exactOptional(),
        queue_limit: z.string().exactOptional(),
        skip_preprocessor: z.stringbool().exactOptional(),
      }),
    )
    .output(z.any()),
  postWWorkspaceJobsRunWaitResultFPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/run_wait_result/f/{path}',
      tags: ['job'],
      summary: 'run flow by path and wait until completion',
      successDescription: 'job result',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        include_header: z.string().exactOptional(),
        queue_limit: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        skip_preprocessor: z.stringbool().exactOptional(),
        memory_id: z.string().exactOptional(),
        take_over: z.stringbool().exactOptional(),
      }),
    )
    .output(z.any()),
  getWWorkspaceJobsRunWaitResultFvVersion: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/run_wait_result/fv/{version}',
      tags: ['job'],
      summary: 'run flow by version with GET and wait until completion',
      successDescription: 'job result',
    })
    .input(
      z.object({
        workspace: z.string(),
        version: z.coerce.bigint().pipe(z.int64()),
        include_header: z.string().exactOptional(),
        queue_limit: z.string().exactOptional(),
        payload: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        skip_preprocessor: z.stringbool().exactOptional(),
        memory_id: z.string().exactOptional(),
        take_over: z.stringbool().exactOptional(),
      }),
    )
    .output(z.any()),
  postWWorkspaceJobsRunWaitResultFvVersion: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/run_wait_result/fv/{version}',
      tags: ['job'],
      summary: 'run flow by version and wait until completion',
      successDescription: 'job result',
    })
    .input(
      z.object({
        workspace: z.string(),
        version: z.coerce.bigint().pipe(z.int64()),
        include_header: z.string().exactOptional(),
        queue_limit: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        skip_preprocessor: z.stringbool().exactOptional(),
        memory_id: z.string().exactOptional(),
        take_over: z.stringbool().exactOptional(),
      }),
    )
    .output(z.any()),
  getWWorkspaceJobsRunAndStreamFPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/run_and_stream/f/{path}',
      tags: ['job'],
      summary: 'run flow by path with GET and stream updates via SSE',
      successDescription: 'server-sent events stream of job updates',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        include_header: z.string().exactOptional(),
        queue_limit: z.string().exactOptional(),
        payload: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        skip_preprocessor: z.stringbool().exactOptional(),
        memory_id: z.string().exactOptional(),
        take_over: z.stringbool().exactOptional(),
        poll_delay_ms: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        include_header: z.string().exactOptional(),
        queue_limit: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        skip_preprocessor: z.stringbool().exactOptional(),
        memory_id: z.string().exactOptional(),
        take_over: z.stringbool().exactOptional(),
        poll_delay_ms: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
      z.object({
        workspace: z.string(),
        version: z.coerce.bigint().pipe(z.int64()),
        include_header: z.string().exactOptional(),
        queue_limit: z.string().exactOptional(),
        payload: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        skip_preprocessor: z.stringbool().exactOptional(),
        memory_id: z.string().exactOptional(),
        take_over: z.stringbool().exactOptional(),
        poll_delay_ms: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
      z.object({
        workspace: z.string(),
        version: z.coerce.bigint().pipe(z.int64()),
        include_header: z.string().exactOptional(),
        queue_limit: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        skip_preprocessor: z.stringbool().exactOptional(),
        memory_id: z.string().exactOptional(),
        take_over: z.stringbool().exactOptional(),
        poll_delay_ms: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        parent_job: z.uuid().exactOptional(),
        tag: z.string().exactOptional(),
        cache_ttl: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        include_header: z.string().exactOptional(),
        queue_limit: z.string().exactOptional(),
        payload: z.string().exactOptional(),
        skip_preprocessor: z.stringbool().exactOptional(),
        poll_delay_ms: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        parent_job: z.uuid().exactOptional(),
        tag: z.string().exactOptional(),
        cache_ttl: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        include_header: z.string().exactOptional(),
        queue_limit: z.string().exactOptional(),
        skip_preprocessor: z.stringbool().exactOptional(),
        poll_delay_ms: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
      z.object({
        workspace: z.string(),
        hash: z.string(),
        parent_job: z.uuid().exactOptional(),
        tag: z.string().exactOptional(),
        cache_ttl: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        include_header: z.string().exactOptional(),
        queue_limit: z.string().exactOptional(),
        payload: z.string().exactOptional(),
        skip_preprocessor: z.stringbool().exactOptional(),
        poll_delay_ms: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
      z.object({
        workspace: z.string(),
        hash: z.string(),
        parent_job: z.uuid().exactOptional(),
        tag: z.string().exactOptional(),
        cache_ttl: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        include_header: z.string().exactOptional(),
        queue_limit: z.string().exactOptional(),
        skip_preprocessor: z.stringbool().exactOptional(),
        poll_delay_ms: z.coerce.bigint().pipe(z.int64()).exactOptional(),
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
    .input(z.object({ workspace: z.string(), flow_job_id: z.string(), node_id: z.string() }))
    .output(z.any()),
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
    .input(z.object({ workspace: z.string(), job_id: z.uuid() }))
    .output(
      z.object({
        approvals: z.array(
          z.object({
            job_id: z.uuid().meta({ description: 'the nested run the step belongs to' }),
            subflows: z
              .array(z.string())
              .meta({
                description:
                  "ids of the subflow steps leading to the nested run, outermost first. Step ids are unique across a flow, loop and branch steps included, so the first one (or the step itself) is a step of the flow run's own graph\n",
              }),
            step_id: z.string(),
            step_summary: z.string().exactOptional(),
            required_events: z
              .int()
              .meta({
                description:
                  'approvals the step required; fewer approvers means it timed out and the flow continued\n',
              }),
            approvers: z.array(
              z.object({
                resume_id: z.int(),
                approver: z.string(),
                approved_at: z.iso.datetime({ offset: true }).exactOptional(),
                approved: z.boolean().exactOptional(),
              }),
            ),
          }),
        ),
        more: z
          .boolean()
          .meta({
            description:
              "more nested runs than are read, typically a loop with an approval in every iteration: their approvals are on those runs' own pages\n",
          }),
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
    .input(z.object({ workspace: z.string(), job_id: z.uuid(), step_id: z.string() }))
    .output(
      z.object({
        flow_id: z.uuid(),
        step_id: z.string(),
        status: z
          .enum(['not_reached', 'skipped', 'failed', 'waiting', 'resumed', 'not_resumed'])
          .meta({
            description:
              "not_reached: the step's own script has not finished yet. failed: the step failed before asking for approval. waiting: the run is suspended on this step. resumed: the run moved past this step. not_resumed: the run ended while waiting (denied, timed out or cancelled).\n",
          }),
        step_job: z
          .uuid()
          .meta({ description: 'the job of the approval step, once it ran' })
          .exactOptional(),
        step_summary: z.string().exactOptional(),
        required_events: z.int().meta({ description: 'number of approvals required to resume' }),
        timeout: z
          .int()
          .meta({ description: 'seconds the run waits for approvals' })
          .exactOptional(),
        suspended_until: z.iso
          .datetime({ offset: true })
          .meta({ description: 'when the wait times out, while waiting' })
          .exactOptional(),
        form_schema: z
          .any()
          .meta({ description: 'form schema for the approval step' })
          .exactOptional(),
        hide_cancel: z.boolean(),
        continue_on_disapprove_timeout: z.boolean(),
        skin: z.enum(['detailed', 'minimal']),
        approval_conditions: z
          .object({
            user_auth_required: z.boolean(),
            user_groups_required: z.array(z.string()),
            self_approval_disabled: z.boolean(),
          })
          .exactOptional(),
        can_approve: z
          .boolean()
          .meta({ description: 'whether the caller can approve, set only while waiting' })
          .exactOptional(),
        description: z
          .any()
          .meta({ description: "description returned by the approval step's script" })
          .exactOptional(),
        default_args: z
          .any()
          .meta({ description: "default form values returned by the approval step's script" })
          .exactOptional(),
        enums: z
          .any()
          .meta({ description: "form enums returned by the approval step's script" })
          .exactOptional(),
        approvals: z
          .array(
            z.object({
              resume_id: z.int(),
              approver: z.string(),
              approved: z.boolean().exactOptional(),
              value: z.any().exactOptional(),
              created_at: z.iso.datetime({ offset: true }).exactOptional(),
            }),
          )
          .meta({
            description:
              'approvals received. approved and value are known only while the run is live; a finished run keeps approver names and, for approvals recorded since it was kept, created_at.\n',
          }),
        error: z
          .any()
          .meta({ description: "the run's error, when status is not_resumed" })
          .exactOptional(),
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
    .input(z.object({ workspace: z.string() }))
    .output(
      z.object({
        approvals: z
          .array(
            z.object({
              job_id: z
                .uuid()
                .meta({
                  description:
                    'the suspended flow run, the one its approval page takes: the root run, or the branch, loop or subflow run holding the approval step\n',
                }),
              flow_path: z.string().exactOptional(),
              flow_summary: z.string().exactOptional(),
              step_summary: z.string().exactOptional(),
              started_by: z.string(),
              created_at: z.iso.datetime({ offset: true }),
              approvals: z.int().meta({ description: 'approvals received so far' }),
              required_approvals: z.int(),
            }),
          )
          .meta({ description: 'the most recent of the listed runs, at most 100' }),
        total: z.int().meta({ description: 'how many runs are listed in all' }),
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
    .input(z.object({ workspace: z.string(), id: z.uuid() })),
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
    .input(z.object({ workspace: z.string(), id: z.uuid() })),
  getWWorkspaceFlowsListPaths: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/flows/list_paths',
      tags: ['flow'],
      summary: 'list all flow paths',
      successDescription: 'list of flow paths',
    })
    .input(z.object({ workspace: z.string() })),
  getWWorkspaceFlowsListSearch: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/flows/list_search',
      tags: ['flow'],
      summary: 'list flows for search',
      successDescription: 'flow list',
    })
    .input(z.object({ workspace: z.string() }))
    .output(z.array(z.object({ path: z.string(), value: z.any() }))),
  getWWorkspaceRunnablesList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/runnables/list',
      tags: ['script'],
      summary: 'list runnables (scripts, flows, apps, agents) merged, ordered and keyset-paginated',
      successDescription: 'a page of merged, ordered runnables',
    })
    .input(
      z.object({
        workspace: z.string(),
        order_by: z.enum(['updated', 'name']).exactOptional(),
        order_desc: z.stringbool().exactOptional(),
        kinds: z.string().exactOptional(),
        show_archived: z.stringbool().exactOptional(),
        include_without_main: z.stringbool().exactOptional(),
        path_start: z.string().exactOptional(),
        paths: z.string().exactOptional(),
        label: z.string().exactOptional(),
        search: z.string().exactOptional(),
        search_any_order: z.stringbool().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z.object({ items: z.array(RunnableItemSchema), next_cursor: z.string().exactOptional() }),
    ),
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
      z.object({
        workspace: z.string(),
        kinds: z.string().exactOptional(),
        include_without_main: z.stringbool().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z.object({
        counts: z
          .record(z.string(), z.int())
          .meta({ description: 'owner prefix (f/<folder> or u/<user>) to count' }),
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
      z.object({
        workspace: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        order_desc: z.stringbool().exactOptional(),
        created_by: z.string().exactOptional(),
        path_start: z.string().exactOptional(),
        path_exact: z.string().exactOptional(),
        show_archived: z.stringbool().exactOptional(),
        starred_only: z.stringbool().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
        with_deployment_msg: z.stringbool().exactOptional(),
        without_description: z.stringbool().exactOptional(),
        dedicated_worker: z.stringbool().exactOptional(),
        label: z.string().exactOptional(),
      }),
    )
    .output(
      z.array(
        z.intersection(
          FlowSchema,
          z.object({
            draft_only: z.boolean().exactOptional(),
            chat_input_enabled: z
              .boolean()
              .meta({
                description:
                  "`chat_input_enabled` of the flow's value,\nprojected so the list can mark flows that open\nas a chat. Omitted when the value has no such\nfield.\n",
              })
              .exactOptional(),
            is_draft: z
              .boolean()
              .meta({
                description:
                  'True when the authed user has a draft for this\nflow — either no deployed row exists at this\npath (draft-only) or the user saved a per-user\ndraft on top of the deployed row.\n',
              })
              .exactOptional(),
            draft_path: z
              .string()
              .meta({
                description:
                  "User-typed path the editor has staged but not\nyet deployed. Sourced from the draft JSON's\n`draft_path` field (the editor only writes it\nwhen the typed path differs from the deployed\none). Lets the home list render the meaningful\nname instead of the autogenerated\n`u/{user}/draft_{uuid}` URL path. Omitted when\nunchanged.\n",
              })
              .exactOptional(),
            draft_users: z
              .array(z.object({ username: z.string().nullable().exactOptional() }))
              .meta({
                description:
                  "Workspace users (including the authed user, and\nthe legacy NULL-email row if any) who have a\nper-user draft at this path. Drives the home\npage's user-avatar circles inside the Draft\nbadge. Omitted when no drafts exist.\n",
              })
              .exactOptional(),
          }),
        ),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(FlowVersionSchema)),
  getWWorkspaceFlowsGetLatestVersionPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/flows/get_latest_version/{path}',
      tags: ['flow'],
      summary: "get flow's latest version",
      successDescription: 'Flow version',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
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
      z.object({
        workspace: z.string(),
        runnable_kind: z.enum(['script', 'flow']),
        path: z.string(),
        match_path_start: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(z.string())),
  getWWorkspaceFlowsListPathsLinkingAgentPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/flows/list_paths_linking_agent/{path}',
      tags: ['flow'],
      summary: 'list flow paths with a step linked to a saved agent',
      successDescription:
        'paths of the flows linking the `ai_agent` resource, as of their last deploy',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.array(z.string())),
  getWWorkspaceFlowsGetVVersion: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/flows/get/v/{version}',
      tags: ['flow'],
      summary: 'get flow version',
      successDescription: 'flow details',
    })
    .input(
      z.object({
        workspace: z.string(),
        version: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        workspace: z.string(),
        version: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        deployment_msg: z.string(),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        with_starred_info: z.stringbool().exactOptional(),
        get_draft: z.stringbool().exactOptional(),
      }),
    )
    .output(z.intersection(FlowSchema, UserDraftOverlaySchema)),
  getWWorkspaceFlowsDeploymentStatusPPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/flows/deployment_status/p/{path}',
      tags: ['flow'],
      summary: 'get flow deployment status',
      successDescription: 'flow status',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(
      z.object({ lock_error_logs: z.string().exactOptional(), job_id: z.uuid().exactOptional() }),
    ),
  getWWorkspaceFlowsGetTriggersCountPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/flows/get_triggers_count/{path}',
      tags: ['flow'],
      summary: 'get triggers count of flow',
      successDescription: 'triggers count',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(TriggersCountSchema),
  getWWorkspaceFlowsListTokensPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/flows/list_tokens/{path}',
      tags: ['flow'],
      summary: 'get tokens with flow scope',
      successDescription: 'tokens list',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.array(TruncatedTokenSchema)),
  postWWorkspaceFlowsToggleWorkspaceErrorHandlerPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/flows/toggle_workspace_error_handler/{path}',
      tags: ['flow'],
      summary: 'Toggle ON and OFF the workspace error handler for a given flow',
      successDescription: 'error handler toggled',
    })
    .input(
      z.object({ workspace: z.string(), path: z.string(), muted: z.boolean().exactOptional() }),
    ),
  getWWorkspaceFlowsExistsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/flows/exists/{path}',
      tags: ['flow'],
      summary: 'exists flow by path',
      successDescription: 'flow details',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean()),
  postWWorkspaceFlowsCreate: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/flows/create',
      tags: ['flow'],
      summary: 'create flow',
      successStatus: 201,
      successDescription: 'flow created',
    })
    .input(z.object({ workspace: z.string(), skip_ci_tests: z.stringbool().exactOptional() })),
  postWWorkspaceFlowsUpdatePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/flows/update/{path}',
      tags: ['flow'],
      summary: 'update flow',
      successDescription: 'flow updated',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        skip_ci_tests: z.stringbool().exactOptional(),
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
      z.object({ workspace: z.string(), path: z.string(), archived: z.boolean().exactOptional() }),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        keep_captures: z.stringbool().exactOptional(),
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
      z.object({
        workspace: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        flow_path: z.string().exactOptional(),
        kind: z.enum(['test', 'deployed', 'all']).exactOptional(),
        mine: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(FlowConversationSchema)),
  getWWorkspaceSlackAgentsChannels: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/slack_agents/channels',
      tags: ['slack_agents'],
      summary: "list the Slack channels this workspace's agents are shared in",
      successDescription:
        "each agent shared in a channel, with whether it is the channel's default",
    })
    .input(z.object({ workspace: z.string() }))
    .output(z.array(SlackAgentChannelSchema)),
  getWWorkspaceSlackAgentsAvailableChannels: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/slack_agents/available_channels',
      tags: ['slack_agents'],
      summary: "list the connected Slack workspace's public channels",
      successDescription: 'a page of public channels',
    })
    .input(z.object({ workspace: z.string(), cursor: z.string().exactOptional() }))
    .output(
      z.object({
        channels: z.array(z.object({ id: z.string(), name: z.string() })),
        next_cursor: z.string().exactOptional(),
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
    .input(z.object({ workspace: z.string() }))
    .output(
      z.object({
        signing_secret_set: z
          .boolean()
          .meta({
            description:
              "agents answer in Slack only when the server has the Slack app's signing secret (SLACK_SIGNING_SECRET)",
          }),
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
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(
      z.object({
        slack_team_name: z
          .string()
          .meta({
            description: 'the connected Slack workspace; absent when Slack is not connected',
          })
          .exactOptional(),
        signing_secret_set: z
          .boolean()
          .meta({
            description:
              "agents answer in Slack only when the server has the Slack app's signing secret (SLACK_SIGNING_SECRET)",
          }),
        bot_name: z
          .string()
          .meta({ description: "the bot's Slack handle; absent when Slack can't be reached" })
          .exactOptional(),
        missing_scopes: z
          .array(z.string())
          .meta({
            description:
              "agent scopes the workspace's Slack connection lacks, so it must be reconnected with AI agents enabled",
          }),
        runs_as: z
          .string()
          .meta({
            description:
              'who the agent runs as (its on_behalf_of); absent unless it runs on behalf of someone',
          })
          .exactOptional(),
        anyone: z
          .boolean()
          .meta({
            description:
              'whether anyone in its channels can ask it (its slack_anyone, kept only while it runs on behalf of someone), rather than workspace members only',
          }),
        can_share: z
          .boolean()
          .meta({
            description:
              "whether the caller can change the agent's channels, as anyone who can edit it can",
          }),
        channels: z.array(SlackAgentChannelSchema),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        channel_id: z.string(),
        channel_name: z.string(),
        is_default: z
          .boolean()
          .meta({
            description: 'whether the agent answers bot mentions in the channel that name no agent',
          })
          .exactOptional(),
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
    .input(z.object({ workspace: z.string(), path: z.string(), channel_id: z.string() })),
  postWWorkspaceFlowConversationsUpdateConversationId: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/flow_conversations/update/{conversation_id}',
      tags: ['flow_conversations'],
      summary: 'rename flow conversation',
      successDescription: 'flow conversation updated',
    })
    .input(
      z.object({
        workspace: z.string(),
        conversation_id: z.uuid(),
        title: z.string().meta({ description: "the chat's name" }),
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
    .input(z.object({ workspace: z.string(), conversation_id: z.uuid() })),
  getWWorkspaceFlowConversationsConversationIdMessages: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/flow_conversations/{conversation_id}/messages',
      tags: ['flow_conversations'],
      summary: 'list conversation messages',
      successDescription: 'conversation messages',
    })
    .input(
      z.object({
        workspace: z.string(),
        conversation_id: z.uuid(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        after_seq: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    )
    .output(z.array(FlowConversationMessageSchema)),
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
      z.object({
        workspace: z.string(),
        system: z.string(),
        user: z.string(),
        model: AIProviderModelSchema.exactOptional(),
        max_tokens: z.int().exactOptional(),
      }),
    )
    .output(z.object({ text: z.string(), model: AIProviderModelSchema })),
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
      z.object({
        workspace: z.string(),
        query: z.string(),
        max_results: z.int().min(1).max(10).exactOptional(),
      }),
    )
    .output(
      z.object({
        results: z.array(
          z.object({
            title: z.string(),
            url: z.string(),
            published_date: z.string().exactOptional(),
            content: z.string(),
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
    .input(z.object({ workspace: z.string(), url: z.string() }))
    .output(
      z.object({
        url: z.string(),
        title: z.string().exactOptional(),
        content: z.string(),
        truncated: z.boolean(),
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
    .input(z.object({ workspace: z.string() }))
    .output(z.array(EvalDatasetSchema)),
  postWWorkspaceAiEvalsDatasetsCreate: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/ai_evals/datasets/create',
      tags: ['ai_evals'],
      summary: 'create an eval dataset',
      successDescription: 'eval dataset created',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string().max(255),
        summary: z.string().max(1000).exactOptional(),
        scorers: z.array(ScorerSchema).max(20).exactOptional(),
        cases: z
          .array(NewEvalCaseSchema)
          .max(1000)
          .meta({
            description:
              'The cases to create the dataset holding, so one can be assembled in a single act rather than created empty and filled in afterwards.',
          })
          .exactOptional(),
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
    .input(z.object({ workspace: z.string(), path: z.string() }))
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        summary: z
          .string()
          .max(1000)
          .meta({ description: 'Left out to keep the stored summary; sent as "" to clear it.' })
          .exactOptional(),
        scorers: z
          .array(ScorerSchema)
          .max(20)
          .meta({
            description:
              "Left out to keep the dataset's columns as they are; sent to replace them wholesale.\n",
          })
          .exactOptional(),
        cases: z
          .array(SaveEvalCaseSchema)
          .max(1000)
          .meta({
            description:
              'The cases as they should stand afterwards: all of them, each carrying its id if the dataset already has it. Sent with the rest of an edit so that a rename the dataset refuses refuses the case edits with it.\n',
          })
          .exactOptional(),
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
    .input(z.object({ workspace: z.string(), path: z.string() })),
  getWWorkspaceAiEvalsCasesListPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/ai_evals/cases/list/{path}',
      tags: ['ai_evals'],
      summary: 'list the cases of an eval dataset',
      successDescription: 'eval cases',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ cases: z.array(EvalCaseSchema) })),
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
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(
      z.object({
        version: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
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
    .input(z.object({ workspace: z.string(), job_id: z.uuid() }))
    .output(
      z.object({
        run: z
          .object({})
          .meta({ description: 'The case, the answer, and every tool call the agent made.' }),
        rendered: z.string().meta({ description: 'The same run as a judge agent is shown it.' }),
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
    .input(z.object({ workspace: z.string() }))
    .output(
      z.object({
        judge_prompt: z
          .string()
          .meta({ description: 'The system prompt a judge agent is created with.' }),
        script_template: z.string(),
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
    .input(z.object({ workspace: z.string(), kind: z.enum(['script', 'agent']).exactOptional() }))
    .output(
      z.array(
        z.intersection(
          ScorerSchema,
          z.object({ dataset: z.string().meta({ description: 'The dataset it is a column of.' }) }),
        ),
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
    .input(z.object({ workspace: z.string(), dataset: z.string(), subject: EvalSubjectSchema })),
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
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .output(z.int()),
  getWWorkspaceAiEvalsExperimentsListAll: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/ai_evals/experiments/list_all',
      tags: ['ai_evals'],
      summary: 'list every experiment, across datasets',
      successDescription:
        'The 100 newest experiments, each naming the dataset it is of. Restricted to datasets the caller can read.\n',
    })
    .input(z.object({ workspace: z.string(), subject_path: z.string().exactOptional() }))
    .output(z.array(EvalExperimentSchema)),
  getWWorkspaceAiEvalsExperimentsResultsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/ai_evals/experiments/results/{path}',
      tags: ['ai_evals'],
      summary: "read an experiment's results, one row per case",
      successDescription: 'experiment results',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        id: z.uuid(),
        baseline: z.uuid().exactOptional(),
      }),
    )
    .output(
      z.object({
        experiment: EvalExperimentSchema,
        baseline: EvalExperimentSchema.exactOptional(),
        scorers: z
          .array(ScorerSchema)
          .meta({
            description: 'The columns, which belong to the dataset rather than the experiment.',
          }),
        rows: z.array(ExperimentRowSchema),
        means: z.array(ScorerMeanSchema),
        regressed: z
          .int()
          .meta({ description: 'Cells scoring lower than the baseline, across every column.' }),
        subject_current_version: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The version the subject is on now. A row that ran against an earlier one describes an agent that no longer exists.\n',
          })
          .exactOptional(),
        subject_deployed_hash: z
          .string()
          .meta({
            description:
              'What the agent hashes to as deployed. A run of unsaved edits carrying this hash ran exactly what is deployed now — the edits were saved — so it is a run of that version rather than of edits.\n',
          })
          .exactOptional(),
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
    .input(z.object({ workspace: z.string(), force: z.stringbool().exactOptional() }))
    .output(z.object({ paths: z.array(z.string()) })),
  getWWorkspaceRawAppsList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/raw_apps/list',
      tags: ['raw_app'],
      summary: 'list all raw apps',
      successDescription: 'All raw apps',
    })
    .input(
      z.object({
        workspace: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        order_desc: z.stringbool().exactOptional(),
        created_by: z.string().exactOptional(),
        path_start: z.string().exactOptional(),
        path_exact: z.string().exactOptional(),
        starred_only: z.stringbool().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(ListableRawAppSchema)),
  getWWorkspaceSharedUiGet: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/shared_ui/get',
      tags: ['workspace'],
      summary: 'get the workspace shared UI folder (full content)',
      successDescription: 'shared UI content',
    })
    .input(z.object({ workspace: z.string() }))
    .output(
      z.object({
        files: z.record(z.string(), z.string()),
        version: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        edited_at: z.iso.datetime({ offset: true }),
        edited_by: z.string(),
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
    .input(z.object({ workspace: z.string() }))
    .output(
      z.object({
        paths: z.array(z.string()),
        sizes: z.record(
          z.string(),
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
        ),
        version: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        edited_at: z.iso.datetime({ offset: true }),
        edited_by: z.string(),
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
    .input(z.object({ workspace: z.string() }))
    .output(
      z.object({
        version: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .input(z.object({ workspace: z.string(), files: z.record(z.string(), z.string()) })),
  getWWorkspaceAiUsage: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/ai/usage',
      tags: ['ai'],
      summary: 'list aggregated AI token usage',
      successDescription: 'usage buckets',
    })
    .input(
      z.object({
        workspace: z.string(),
        days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(365),
          )
          .exactOptional(),
        group_by: z.enum(['day', 'user', 'model']).exactOptional(),
        scope: z.enum(['workspace', 'self']).exactOptional(),
      }),
    )
    .output(
      z.object({
        buckets: z.array(AITokenUsageBucketSchema),
        truncated: z
          .boolean()
          .meta({
            description: 'more buckets matched than were returned, so summing them under-reports',
          }),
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
    .input(z.object({ workspace: z.string(), events: z.array(AITokenUsageEventSchema) })),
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
      z.object({
        workspace: z.string(),
        name: z.string(),
        args: z
          .any()
          .meta({ description: "the tool's arguments, as the model sent them" })
          .exactOptional(),
        context: z
          .looseObject({
            live_editors: z
              .array(
                z.object({
                  kind: z.string(),
                  storage_path: z.string(),
                  effective_path: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            cells: z
              .array(z.object({ kind: z.string(), storage_path: z.string(), value: z.any() }))
              .exactOptional(),
          })
          .meta({ description: 'browser-held state the tool reads' })
          .exactOptional(),
      }),
    )
    .output(z.object({ text: z.string(), is_error: z.boolean(), effects: z.array(z.any()) })),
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
    .input(z.object({ workspace: z.string(), token: z.string() }))
    .output(z.any()),
  getWWorkspaceAiSessionsList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/ai/sessions/list',
      tags: ['ai'],
      summary: "list the calling user's AI session backups in the workspace object storage",
      successDescription:
        'backups, newest first; `enabled` is false when the workspace has no storage for them',
    })
    .input(z.object({ workspace: z.string() }))
    .output(
      z.object({
        enabled: z.boolean(),
        storage_id: z
          .string()
          .meta({
            description:
              'names the storage answered from; sync state recorded against another one is void',
          })
          .exactOptional(),
        backup_generation: z
          .int()
          .meta({
            description:
              'bumped by every workspace key rotation; sync state recorded under another one is void',
          })
          .exactOptional(),
        fallback: z
          .boolean()
          .meta({
            description:
              "the storage answered from is the instance object store, standing in for a workspace without storage of its own; a removal owed to it is retired by any answer from the workspace's own storage",
          })
          .exactOptional(),
        sessions: z
          .array(AISessionBackupListingSchema)
          .meta({ description: 'the newest 500 at most' }),
        truncated: z
          .boolean()
          .meta({ description: 'the user has more sessions than the answer names' })
          .exactOptional(),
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
      z.object({
        workspace: z.string(),
        ids: z.array(z.string()).max(20),
        resume: AISessionBackupCursorSchema.exactOptional(),
      }),
    )
    .output(
      z.object({
        enabled: z.boolean(),
        storage_id: z.string().exactOptional(),
        backup_generation: z.int().exactOptional(),
        fallback: z.boolean().exactOptional(),
        sessions: z.array(AISessionBackupSchema),
        deferred: z.array(z.string()),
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
      z.object({
        workspace: z.string(),
        owner: z
          .string()
          .meta({
            description:
              "the email the push was prepared for; refused with a 409 when it is not the caller's",
          }),
        sessions: z.array(AISessionBackupPushSchema).exactOptional(),
        removed: z.array(z.string()).exactOptional(),
      }),
    )
    .output(
      z.object({
        enabled: z.boolean(),
        storage_id: z.string().exactOptional(),
        backup_generation: z.int().exactOptional(),
        fallback: z.boolean().exactOptional(),
        results: z.array(
          z.object({
            id: z.string(),
            error: z.string().exactOptional(),
            needs_whole: z
              .boolean()
              .meta({
                description:
                  'nothing was written and the session must be pushed whole again; an incremental part found no listed session to ride on (the backup was removed, or a push split over parts is in progress or was abandoned), or a later part of a push split over parts found another push had superseded it',
              })
              .exactOptional(),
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
      z.object({
        workspace: z.string(),
        artifact_id: z.string().meta({ description: "the artifact's id in the author's session" }),
        name: z.string(),
        kind: z.enum(['md', 'html']),
        version: z.int().min(1),
        content: z.string(),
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
    .input(z.object({ workspace: z.string(), artifact_id: z.string() }))
    .output(
      z.object({ retention_secs: z.int(), share: SharedAiArtifactInfoSchema.exactOptional() }),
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
    .input(z.object({ workspace: z.string() }))
    .output(z.array(SharedAiArtifactInfoSchema)),
  getWWorkspaceAiSharedArtifactsGetId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/ai/shared_artifacts/get/{id}',
      tags: ['ai'],
      summary: 'get a shared AI session artifact',
      successDescription: 'the shared artifact',
    })
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .output(
      z.intersection(
        SharedAiArtifactInfoSchema,
        z.object({
          content: z.string(),
          can_unshare: z
            .boolean()
            .meta({ description: 'whether the caller authored the share or is a workspace admin' }),
        }),
      ),
    ),
  deleteWWorkspaceAiSharedArtifactsDeleteId: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/ai/shared_artifacts/delete/{id}',
      tags: ['ai'],
      summary: 'stop sharing an AI session artifact',
      successDescription: 'share deleted',
    })
    .input(z.object({ workspace: z.string(), id: z.uuid() })),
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
      z.object({
        workspace: z.string(),
        session_id: z.string().meta({ description: "the session's id in the author's browser" }),
        name: z.string(),
        is_public: z
          .boolean()
          .meta({
            description:
              'left as it is on an existing share when absent; a new share starts private',
          })
          .exactOptional(),
        message_count: z.int().min(0),
        snapshot: z.any(),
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
    .input(z.object({ workspace: z.string(), session_id: z.string() }))
    .output(z.object({ share: SharedAiSessionInfoSchema.exactOptional() })),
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
    .input(z.object({ workspace: z.string() }))
    .output(
      z.array(
        z.intersection(
          SharedAiSessionInfoSchema,
          z.object({
            mine: z.boolean(),
            session_id: z.string().exactOptional(),
            opened_at: z.iso
              .datetime({ offset: true })
              .meta({ description: 'when the caller last opened this share by link' })
              .exactOptional(),
          }),
        ),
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
    .input(z.object({ workspace: z.string(), id: z.uuid(), is_public: z.boolean() }))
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
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .output(
      z.intersection(
        SharedAiSessionInfoSchema,
        z.object({
          snapshot: z.any(),
          can_unshare: z
            .boolean()
            .meta({ description: 'whether the caller authored the share or is a workspace admin' }),
          mine: z.boolean().meta({ description: 'whether the caller authored the share' }),
        }),
      ),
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
    .input(z.object({ workspace: z.string(), id: z.uuid() })),
  deleteWWorkspaceAiSharedSessionsDeleteId: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/ai/shared_sessions/delete/{id}',
      tags: ['ai'],
      summary: 'stop sharing an AI session',
      successDescription: 'share deleted',
    })
    .input(z.object({ workspace: z.string(), id: z.uuid() })),
  getWWorkspaceAppsGetDataVSecretWithExtension: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps/get_data/v/{secretWithExtension}',
      tags: ['app'],
      summary: 'get raw app data by',
      successDescription: 'app details',
    })
    .input(z.object({ workspace: z.string(), secretWithExtension: z.string() })),
  getWWorkspaceAppsListSearch: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps/list_search',
      tags: ['app'],
      summary: 'list apps for search',
      successDescription: 'app list',
    })
    .input(z.object({ workspace: z.string() }))
    .output(z.array(z.object({ path: z.string(), value: z.any() }))),
  getWWorkspaceAppsList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps/list',
      tags: ['app'],
      summary: 'list all apps',
      successDescription: 'All apps',
    })
    .input(
      z.object({
        workspace: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        order_desc: z.stringbool().exactOptional(),
        created_by: z.string().exactOptional(),
        path_start: z.string().exactOptional(),
        path_exact: z.string().exactOptional(),
        starred_only: z.stringbool().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
        with_deployment_msg: z.stringbool().exactOptional(),
        label: z.string().exactOptional(),
      }),
    )
    .output(z.array(ListableAppSchema)),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        value: z.any(),
        summary: z.string(),
        policy: PolicySchema,
        deployment_message: z.string().exactOptional(),
        custom_path: z.string().exactOptional(),
        preserve_on_behalf_of: z
          .boolean()
          .meta({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
          })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
        skip_draft_deletion: z
          .boolean()
          .meta({
            description:
              'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
          })
          .exactOptional(),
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
    .input(z.object({ workspace: z.string() })),
  getWWorkspaceAppsExistsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps/exists/{path}',
      tags: ['app'],
      summary: 'does an app exisst at path',
      successDescription: 'app exists',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean()),
  getWWorkspaceAppsGetPPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps/get/p/{path}',
      tags: ['app'],
      summary: 'get app by path',
      successDescription: 'app details',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        with_starred_info: z.stringbool().exactOptional(),
        get_draft: z.stringbool().exactOptional(),
        raw_app: z.stringbool().exactOptional(),
      }),
    )
    .output(z.intersection(AppWithLastVersionSchema, UserDraftOverlaySchema)),
  postWWorkspaceAppsPreviewSdkToken: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/apps/preview_sdk_token',
      tags: ['app'],
      summary: "mint a frontend SDK token for the raw app editor's preview",
      successDescription: 'the token',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string().meta({ description: 'App being edited; may not be deployed yet.' }),
        scopes: z
          .array(z.string())
          .meta({
            description:
              "Scopes from the policy being edited. Capped by the curated allowlist and by the caller's own scopes, and minted as the caller, so it grants nothing they could not mint themselves.\n",
          }),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        sdk_consent: z.stringbool().exactOptional(),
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
    .input(z.object({ workspace: z.string(), path: z.string() }))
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(AppHistorySchema)),
  getWWorkspaceAppsGetLatestVersionPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps/get_latest_version/{path}',
      tags: ['app'],
      summary: "get apps's latest version",
      successDescription: 'App version',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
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
      z.object({
        workspace: z.string(),
        runnable_kind: z.enum(['script', 'flow']),
        path: z.string(),
      }),
    )
    .output(z.array(z.string())),
  postWWorkspaceAppsHistoryUpdateAIdVVersion: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/apps/history_update/a/{id}/v/{version}',
      tags: ['app'],
      summary: 'update app history',
      successDescription: 'success',
    })
    .input(
      z.object({
        workspace: z.string(),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        version: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        deployment_msg: z.string().exactOptional(),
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
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(GuestEntrySchema),
  getWWorkspaceAppsUPublicAppPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps_u/public_app/{path}',
      tags: ['app'],
      summary: 'get public app by secret',
      successDescription: 'app details',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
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
      z.object({
        workspace: z.string(),
        secret: z.string(),
        sdk_consent: z.stringbool().exactOptional(),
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
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.any()),
  getWWorkspaceAppsSecretOfPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps/secret_of/{path}',
      tags: ['app'],
      summary: 'get public secret of app',
      successDescription: 'app secret',
    })
    .input(z.object({ workspace: z.string(), path: z.string() })),
  getWWorkspaceAppsSecretOfLatestVersionPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps/secret_of_latest_version/{path}',
      tags: ['app'],
      summary: 'get public secret of latest version of an app bundle',
      successDescription: 'app secret',
    })
    .input(z.object({ workspace: z.string(), path: z.string() })),
  getWWorkspaceAppsGetVId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps/get/v/{id}',
      tags: ['app'],
      summary: 'get app by version',
      successDescription: 'app details',
    })
    .input(
      z.object({
        workspace: z.string(),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
    .input(z.object({ workspace: z.string(), path: z.string() })),
  postWWorkspaceAppsUpdatePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/apps/update/{path}',
      tags: ['app'],
      summary: 'update app',
      successDescription: 'app updated',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        summary: z.string().exactOptional(),
        value: z.any().exactOptional(),
        policy: PolicySchema.exactOptional(),
        execution_mode: z
          .enum(['viewer', 'publisher', 'guest', 'anonymous'])
          .meta({
            description:
              "Changes who may open the app and leaves the rest of the deployed policy, its run-as user included, as it is. Applied under the same lock as a deploy, so neither overwrites the other. Cannot be sent with `policy`, which states its own mode. When the app runs as another user, refused to a caller who is neither an admin nor in 'wm_deployers', and to an operator with builder rights even in 'wm_deployers'; they change the mode by deploying.",
          })
          .exactOptional(),
        deployment_message: z.string().exactOptional(),
        custom_path: z.string().exactOptional(),
        preserve_on_behalf_of: z
          .boolean()
          .meta({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
          })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
        skip_draft_deletion: z
          .boolean()
          .meta({
            description:
              'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
          })
          .exactOptional(),
        allow_kind_change: z
          .boolean()
          .meta({
            description:
              'When true, this deploy may switch the app between low-code and raw. Without it, deploying a value to an app of the other kind is refused so an app is never converted by accident.',
          })
          .exactOptional(),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        summary: z.string(),
        value: z
          .object({
            files: z.record(z.string(), z.string()),
            runnables: z.object({}).exactOptional(),
            data: z.object({}).exactOptional(),
          })
          .meta({
            description:
              "The raw app's value. `files` maps each source path to its content and must contain an entry point; `runnables` and `data` are carried through unchanged.",
          }),
        policy: PolicySchema,
        deployment_message: z.string().exactOptional(),
        custom_path: z.string().exactOptional(),
        preserve_on_behalf_of: z
          .boolean()
          .meta({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
          })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
        skip_draft_deletion: z
          .boolean()
          .meta({
            description:
              'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
          })
          .exactOptional(),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        summary: z.string().exactOptional(),
        value: z
          .object({
            files: z.record(z.string(), z.string()),
            runnables: z.object({}).exactOptional(),
            data: z.object({}).exactOptional(),
          })
          .meta({
            description:
              "The raw app's value. `files` maps each source path (e.g. `/index.tsx`, `/App.tsx`, `/package.json`) to its content and must contain an entry point (`/index.tsx`, `/index.ts` or `/index.js`); `runnables` and `data` are carried through unchanged.",
          }),
        policy: PolicySchema.exactOptional(),
        deployment_message: z.string().exactOptional(),
        custom_path: z.string().exactOptional(),
        preserve_on_behalf_of: z
          .boolean()
          .meta({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
          })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
        skip_draft_deletion: z
          .boolean()
          .meta({
            description:
              'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
          })
          .exactOptional(),
        allow_kind_change: z
          .boolean()
          .meta({
            description:
              'When true, this deploy may switch the app between low-code and raw. Without it, deploying a value to an app of the other kind is refused so an app is never converted by accident.',
          })
          .exactOptional(),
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
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(AppDeployedSchema),
  getWWorkspaceAppsCustomPathExistsCustomPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps/custom_path_exists/{custom_path}',
      tags: ['app'],
      summary: 'check if custom path exists',
      successDescription: 'custom path exists',
    })
    .input(z.object({ workspace: z.string(), custom_path: z.string() }))
    .output(z.boolean()),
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
      z.object({
        workspace: z.string(),
        s3_objects: z.array(S3ObjectSchema),
        expiry_secs: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'how long the signature stays valid, in seconds. Defaults to 43200 (12h) and is clamped server-side to [60, 604800] (1 minute to 7 days).',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(S3ObjectSchema)),
  postWWorkspaceAppsUExecuteComponentPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/apps_u/execute_component/{path}',
      tags: ['app'],
      summary: 'executeComponent',
      successDescription: 'job uuid',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        component: z.string(),
        version: z.int().exactOptional(),
        args: z.any(),
        raw_code: z
          .object({
            content: z.string(),
            language: z.string(),
            path: z.string().exactOptional(),
            lock: z.string().exactOptional(),
            cache_ttl: z.int().exactOptional(),
            tag: z.string().exactOptional(),
            modules: z
              .record(z.string(), ScriptModuleSchema)
              .nullable()
              .meta({
                description:
                  'Additional modules keyed by relative file path. Honored in preview only: a deployed app runs the modules stored with its runnable.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        id: z.int().exactOptional(),
        force_viewer_static_fields: z.object({}).exactOptional(),
        force_viewer_one_of_fields: z.object({}).exactOptional(),
        force_viewer_allow_user_resources: z.array(z.string()).exactOptional(),
        force_viewer_sensitive_inputs: z.array(z.string()).exactOptional(),
        force_viewer_delete_after_secs: z.int().exactOptional(),
        run_query_params: z
          .object({})
          .meta({ description: 'Runnable query parameters' })
          .exactOptional(),
        temp_script_refs: z
          .record(z.string(), z.string())
          .nullable()
          .meta({
            description:
              'Map of relative-import script path -> temp storage hash. Only honored for inline-script (raw_code) execution so app dev resolves those imports from not-yet-deployed local content.',
          })
          .exactOptional(),
        on_behalf_of: z
          .string()
          .nullable()
          .meta({
            description:
              'Preview mode (force_viewer_static_fields set) only: run as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
          })
          .exactOptional(),
        viewer_data_access: z
          .boolean()
          .nullable()
          .meta({
            description:
              "Preview mode only: the inline runnable's viewer_data_access policy setting (run mode reads it from the deployed policy).",
          })
          .exactOptional(),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        file_key: z.string().exactOptional(),
        file_extension: z.string().exactOptional(),
        s3_resource_path: z.string().exactOptional(),
        resource_type: z.string().exactOptional(),
        storage: z.string().exactOptional(),
        content_type: z.string().exactOptional(),
        content_disposition: z.string().exactOptional(),
      }),
    )
    .output(z.object({ file_key: z.string(), delete_token: z.string() })),
  deleteWWorkspaceAppsUDeleteS3File: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/apps_u/delete_s3_file',
      tags: ['app'],
      summary: 'delete s3 file from app',
      successDescription: 'file deleted',
    })
    .input(z.object({ workspace: z.string(), delete_token: z.string() })),
  getWWorkspaceAppsULoadFileMetadataPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps_u/load_file_metadata/{path}',
      tags: ['app'],
      summary: 'Load metadata of an s3 file on-behalf of the app author (deployed app)',
      successDescription: 'FileMetadata',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        file_key: z.string(),
        storage: z.string().exactOptional(),
        sig: z.string().exactOptional(),
        exp: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        file_key: z.string(),
        file_size_in_bytes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        file_mime_type: z.string().exactOptional(),
        csv_separator: z.string().exactOptional(),
        csv_has_header: z.stringbool().exactOptional(),
        read_bytes_from: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        read_bytes_length: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        storage: z.string().exactOptional(),
        sig: z.string().exactOptional(),
        exp: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        file_key: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        sort_col: z.string().exactOptional(),
        sort_desc: z.stringbool().exactOptional(),
        search_col: z.string().exactOptional(),
        search_term: z.string().exactOptional(),
        storage: z.string().exactOptional(),
        filters: z.string().exactOptional(),
        sig: z.string().exactOptional(),
        exp: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        file_key: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        sort_col: z.string().exactOptional(),
        sort_desc: z.stringbool().exactOptional(),
        search_col: z.string().exactOptional(),
        search_term: z.string().exactOptional(),
        storage: z.string().exactOptional(),
        csv_separator: z.string().exactOptional(),
        csv_has_header: z.stringbool().exactOptional(),
        filters: z.string().exactOptional(),
        sig: z.string().exactOptional(),
        exp: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        file_key: z.string(),
        search_col: z.string().exactOptional(),
        search_term: z.string().exactOptional(),
        storage: z.string().exactOptional(),
        csv_separator: z.string().exactOptional(),
        csv_has_header: z.stringbool().exactOptional(),
        filters: z.string().exactOptional(),
        sig: z.string().exactOptional(),
        exp: z.string().exactOptional(),
      }),
    )
    .output(z.object({ count: z.number().exactOptional() })),
  getWWorkspaceAppsUDownloadS3ParquetFileAsCsvPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/apps_u/download_s3_parquet_file_as_csv/{path}',
      tags: ['app'],
      summary: 'Download a parquet s3 file as csv on-behalf of the app author (deployed app)',
      successDescription: 'The downloaded file',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        file_key: z.string(),
        storage: z.string().exactOptional(),
        sig: z.string().exactOptional(),
        exp: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        scheduled_for: z.iso.datetime({ offset: true }).exactOptional(),
        scheduled_in_secs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip_preprocessor: z.stringbool().exactOptional(),
        parent_job: z.uuid().exactOptional(),
        tag: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        include_header: z.string().exactOptional(),
        invisible_to_owner: z.stringbool().exactOptional(),
        memory_id: z.string().exactOptional(),
        take_over: z.stringbool().exactOptional(),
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
      z.object({
        workspace: z.string(),
        version: z.coerce.bigint().pipe(z.int64()),
        scheduled_for: z.iso.datetime({ offset: true }).exactOptional(),
        scheduled_in_secs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip_preprocessor: z.stringbool().exactOptional(),
        parent_job: z.uuid().exactOptional(),
        tag: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        include_header: z.string().exactOptional(),
        invisible_to_owner: z.stringbool().exactOptional(),
        memory_id: z.string().exactOptional(),
        take_over: z.stringbool().exactOptional(),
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
      z.object({
        workspace: z.string(),
        job_ids: z.array(z.string()),
        script_options_by_path: z.record(
          z.string(),
          z.object({
            input_transforms: z.record(z.string(), InputTransformSchema).exactOptional(),
            use_latest_version: z.boolean().exactOptional(),
          }),
        ),
        flow_options_by_path: z.record(
          z.string(),
          z.object({
            input_transforms: z.record(z.string(), InputTransformSchema).exactOptional(),
            use_latest_version: z.boolean().exactOptional(),
          }),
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
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        scheduled_for: z.iso.datetime({ offset: true }).exactOptional(),
        scheduled_in_secs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        parent_job: z.uuid().exactOptional(),
        tag: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        include_header: z.string().exactOptional(),
        invisible_to_owner: z.stringbool().exactOptional(),
        step_id: z
          .string()
          .meta({
            description:
              'top-level step id to restart the flow from (or the outermost container when restarting at a nested step)',
          }),
        branch_or_iteration_n: z
          .int()
          .meta({
            description:
              'for branchall or loop at the top level, the iteration at which the flow should restart (optional)',
          })
          .exactOptional(),
        flow_version: z
          .int()
          .meta({
            description:
              'specific flow version to use for restart (optional, uses current version if not specified)',
          })
          .exactOptional(),
        failed_only: z
          .boolean()
          .meta({
            description:
              'for a parallel for-loop or branch-all at the restart point (`step_id`, or the last `nested_path` entry), keep the iterations (branches) that succeeded and rerun only the others from their first step, each in its original position. Cannot be combined with an iteration to restart at on that same step.',
          })
          .exactOptional(),
        from_failed_step: z
          .boolean()
          .meta({
            description:
              'with `failed_only`, resume each failed iteration (branch) at the step where it failed, keeping the steps before it, rather than rerunning it from its first step.',
          })
          .exactOptional(),
        nested_path: z
          .array(
            z.object({
              step_id: z.string().meta({ description: 'step id at this nesting level' }),
              branch_or_iteration_n: z
                .int()
                .meta({
                  description:
                    'for ForLoop containers, the iteration to restart at (0-based; iterations 0..n-1 are preserved)',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              "path of additional steps to descend into AFTER `step_id`. Each entry represents one level of nesting inside the spawned child of the previous level's container (BranchOne / sequential ForLoop iteration / Subflow). When non-empty, the actual restart point is the LAST entry's step_id.",
          })
          .exactOptional(),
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
      z.object({
        workspace: z.string(),
        hash: z.string(),
        scheduled_for: z.iso.datetime({ offset: true }).exactOptional(),
        scheduled_in_secs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        skip_preprocessor: z.stringbool().exactOptional(),
        parent_job: z.uuid().exactOptional(),
        tag: z.string().exactOptional(),
        cache_ttl: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        retry: z.string().exactOptional(),
        include_header: z.string().exactOptional(),
        invisible_to_owner: z.stringbool().exactOptional(),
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
      z.object({
        workspace: z.string(),
        include_header: z.string().exactOptional(),
        invisible_to_owner: z.stringbool().exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        job_id: z.uuid().exactOptional(),
        content: z.string().meta({ description: 'The code to run' }).exactOptional(),
        path: z.string().meta({ description: 'The path to the script' }).exactOptional(),
        script_hash: z.string().meta({ description: 'The hash of the script' }).exactOptional(),
        args: ScriptArgsSchema,
        language: ScriptLangSchema.exactOptional(),
        tag: z.string().exactOptional(),
        kind: z.enum(['code', 'identity', 'http']).exactOptional(),
        dedicated_worker: z.boolean().exactOptional(),
        lock: z.string().exactOptional(),
        flow_path: z.string().exactOptional(),
        modules: z
          .record(z.string(), ScriptModuleSchema)
          .nullable()
          .meta({ description: 'Additional script modules keyed by relative file path' })
          .exactOptional(),
        temp_script_refs: z
          .record(z.string(), z.string())
          .nullable()
          .meta({
            description:
              'Map of relative-import script path -> temp storage hash so the preview job resolves those imports from not-yet-deployed local content instead of the deployed script',
          })
          .exactOptional(),
        on_behalf_of: z
          .string()
          .nullable()
          .meta({
            description:
              'Run the preview as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
          })
          .exactOptional(),
        viewer_data_access: z
          .boolean()
          .nullable()
          .meta({
            description:
              "Data table and object storage access as the caller rather than as the job's identity, as a full-code app's inline runnable flagged viewer_data_access does for its viewer.",
          })
          .exactOptional(),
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
      z.object({
        workspace: z.string(),
        content: z.string().meta({ description: 'The code to run' }),
        args: ScriptArgsSchema,
        language: ScriptLangSchema,
      }),
    )
    .output(z.any()),
  postWWorkspaceJobsRunInlinePPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/run_inline/p/{path}',
      tags: ['job'],
      summary: 'run script by path without starting a new job',
      successDescription: 'script result',
    })
    .input(
      z.object({ workspace: z.string(), path: z.string(), args: ScriptArgsSchema.exactOptional() }),
    )
    .output(z.any()),
  postWWorkspaceJobsRunInlineHHash: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/run_inline/h/{hash}',
      tags: ['job'],
      summary: 'run script by hash without starting a new job',
      successDescription: 'script result',
    })
    .input(
      z.object({ workspace: z.string(), hash: z.string(), args: ScriptArgsSchema.exactOptional() }),
    )
    .output(z.any()),
  postWWorkspaceJobsRunWaitResultPreview: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/run_wait_result/preview',
      tags: ['job'],
      summary: 'run script preview and wait for result',
      successDescription: 'job result',
    })
    .input(
      z.object({
        workspace: z.string(),
        content: z.string().meta({ description: 'The code to run' }).exactOptional(),
        path: z.string().meta({ description: 'The path to the script' }).exactOptional(),
        script_hash: z.string().meta({ description: 'The hash of the script' }).exactOptional(),
        args: ScriptArgsSchema,
        language: ScriptLangSchema.exactOptional(),
        tag: z.string().exactOptional(),
        kind: z.enum(['code', 'identity', 'http']).exactOptional(),
        dedicated_worker: z.boolean().exactOptional(),
        lock: z.string().exactOptional(),
        flow_path: z.string().exactOptional(),
        modules: z
          .record(z.string(), ScriptModuleSchema)
          .nullable()
          .meta({ description: 'Additional script modules keyed by relative file path' })
          .exactOptional(),
        temp_script_refs: z
          .record(z.string(), z.string())
          .nullable()
          .meta({
            description:
              'Map of relative-import script path -> temp storage hash so the preview job resolves those imports from not-yet-deployed local content instead of the deployed script',
          })
          .exactOptional(),
        on_behalf_of: z
          .string()
          .nullable()
          .meta({
            description:
              'Run the preview as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
          })
          .exactOptional(),
        viewer_data_access: z
          .boolean()
          .nullable()
          .meta({
            description:
              "Data table and object storage access as the caller rather than as the job's identity, as a full-code app's inline runnable flagged viewer_data_access does for its viewer.",
          })
          .exactOptional(),
      }),
    )
    .output(z.any()),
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
      z.object({
        workspace: z.string(),
        job_id: z.string(),
        entrypoint: z.string(),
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
      z.object({
        workspace: z.string(),
        raw_scripts: z.array(RawScriptForDependenciesSchema),
        entrypoint: z.string(),
      }),
    )
    .output(z.object({ lock: z.string() })),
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
      z.object({
        workspace: z.string(),
        raw_scripts: z.array(RawScriptForDependenciesSchema),
        entrypoint: z.string(),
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
    .input(z.object({ workspace: z.string(), path: z.string(), flow_value: FlowValueSchema })),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        job_id: z.uuid().exactOptional(),
        args: ScriptArgsSchema.exactOptional(),
        steps: z
          .record(
            z.string(),
            z.object({
              return_value: z
                .any()
                .meta({ description: 'the step is skipped and returns this value' })
                .exactOptional(),
              function: z
                .string()
                .meta({
                  description:
                    'name of a function of the code of `caller_job_id` that runs instead of the step (exported, in TypeScript)',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'step id -> override. A step inside a subflow is named by the path of step ids to it, `sub:inner` for step `inner` of the subflow that step `sub` calls.',
          })
          .exactOptional(),
        caller_job_id: z
          .uuid()
          .meta({
            description:
              'the job whose code defines the replacing functions, usually the calling test; a script run or a script preview. Required with a `function` override.',
          })
          .exactOptional(),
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
      z.object({
        workspace: z.string(),
        include_header: z.string().exactOptional(),
        invisible_to_owner: z.stringbool().exactOptional(),
        job_id: z.uuid().exactOptional(),
        memory_id: z.string().exactOptional(),
        take_over: z.stringbool().exactOptional(),
        value: FlowValueSchema,
        path: z.string().exactOptional(),
        args: ScriptArgsSchema,
        tag: z.string().exactOptional(),
        restarted_from: RestartedFromSchema.exactOptional(),
        temp_script_refs: z
          .record(z.string(), z.string())
          .nullable()
          .meta({
            description:
              'Map of relative-import script path -> temp storage hash, propagated to each flow step so inline-script relative imports resolve from not-yet-deployed local content instead of the deployed script',
          })
          .exactOptional(),
        on_behalf_of: z
          .string()
          .nullable()
          .meta({
            description:
              'Run the preview as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
          })
          .exactOptional(),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        memory_id: z.string().exactOptional(),
        take_over: z.stringbool().exactOptional(),
        user_message: z.string().exactOptional(),
        user_attachments: z.array(z.any()).exactOptional(),
        previous_messages: z
          .array(z.any())
          .meta({
            description:
              "The history to answer from, as chat messages, when the agent's memory is off.\nAn agent with managed memory reads its conversation instead and ignores this.\n",
          })
          .exactOptional(),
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
      z.object({
        workspace: z.string(),
        memory_id: z.string().exactOptional(),
        take_over: z.stringbool().exactOptional(),
        value: FlowValueSchema,
        path: z.string().exactOptional(),
        args: ScriptArgsSchema,
        tag: z.string().exactOptional(),
        restarted_from: RestartedFromSchema.exactOptional(),
        temp_script_refs: z
          .record(z.string(), z.string())
          .nullable()
          .meta({
            description:
              'Map of relative-import script path -> temp storage hash, propagated to each flow step so inline-script relative imports resolve from not-yet-deployed local content instead of the deployed script',
          })
          .exactOptional(),
        on_behalf_of: z
          .string()
          .nullable()
          .meta({
            description:
              'Run the preview as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
          })
          .exactOptional(),
      }),
    )
    .output(z.any()),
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
      z.object({
        workspace: z.string(),
        entrypoint_function: z
          .string()
          .meta({ description: 'Name of the function to execute for dynamic select' }),
        args: z
          .object({})
          .meta({ description: 'Arguments to pass to the function' })
          .exactOptional(),
        runnable_ref: z.xor([
          z.object({
            source: z.literal('deployed'),
            path: z.string().meta({ description: 'Path to the deployed script or flow' }),
            runnable_kind: RunnableKindSchema,
          }),
          z.object({
            source: z.literal('inline'),
            code: z.string().meta({ description: 'Code content for inline execution' }),
            language: ScriptLangSchema.exactOptional(),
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
      z.object({
        workspace: z.string(),
        order_desc: z.stringbool().exactOptional(),
        created_by: z.string().exactOptional(),
        parent_job: z.uuid().exactOptional(),
        worker: z.string().exactOptional(),
        script_path_exact: z.string().exactOptional(),
        script_path_start: z.string().exactOptional(),
        schedule_path: z.string().exactOptional(),
        trigger_path: z.string().exactOptional(),
        trigger_kind: z.string().exactOptional(),
        script_hash: z.string().exactOptional(),
        started_before: z.iso.datetime({ offset: true }).exactOptional(),
        started_after: z.iso.datetime({ offset: true }).exactOptional(),
        success: z.stringbool().exactOptional(),
        scheduled_for_before_now: z.stringbool().exactOptional(),
        job_kinds: z.string().exactOptional(),
        suspended: z.stringbool().exactOptional(),
        running: z.stringbool().exactOptional(),
        args: z.string().exactOptional(),
        result: z.string().exactOptional(),
        allow_wildcards: z.stringbool().exactOptional(),
        tag: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        all_workspaces: z.stringbool().exactOptional(),
        is_not_schedule: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(QueuedJobSchema)),
  getWWorkspaceJobsQueueCount: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/queue/count',
      tags: ['job'],
      summary: 'get queue count',
      successDescription: 'queue count',
    })
    .input(z.object({ workspace: z.string(), all_workspaces: z.stringbool().exactOptional() }))
    .output(z.object({ database_length: z.int(), suspended: z.int().exactOptional() })),
  getWWorkspaceJobsOldest: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/oldest',
      tags: ['job'],
      summary: 'get the creation date of the oldest job',
      successDescription: 'creation date of the oldest job, absent when there is none',
    })
    .input(z.object({ workspace: z.string(), all_workspaces: z.stringbool().exactOptional() }))
    .output(z.object({ created_at: z.iso.datetime({ offset: true }).exactOptional() })),
  getWWorkspaceJobsCompletedCount: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/completed/count',
      tags: ['job'],
      summary: 'get completed count',
      successDescription: 'completed count',
    })
    .input(z.object({ workspace: z.string() }))
    .output(z.object({ database_length: z.int() })),
  getWWorkspaceJobsCompletedCountJobs: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/completed/count_jobs',
      tags: ['job'],
      summary: 'count number of completed jobs with filter',
      successDescription: 'Count of completed jobs',
    })
    .input(
      z.object({
        workspace: z.string(),
        completed_after_s_ago: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        success: z.stringbool().exactOptional(),
        tags: z.string().exactOptional(),
        all_workspaces: z.stringbool().exactOptional(),
      }),
    )
    .output(z.int()),
  getWWorkspaceJobsListFilteredUuids: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/list_filtered_uuids',
      tags: ['job'],
      summary: 'get the ids of all jobs matching the given filters',
      successDescription: 'uuids of jobs',
    })
    .input(
      z.object({
        workspace: z.string(),
        order_desc: z.stringbool().exactOptional(),
        created_by: z.string().exactOptional(),
        label: z.string().exactOptional(),
        worker: z.string().exactOptional(),
        parent_job: z.uuid().exactOptional(),
        script_path_exact: z.string().exactOptional(),
        script_path_start: z.string().exactOptional(),
        schedule_path: z.string().exactOptional(),
        script_hash: z.string().exactOptional(),
        started_before: z.iso.datetime({ offset: true }).exactOptional(),
        started_after: z.iso.datetime({ offset: true }).exactOptional(),
        created_before: z.iso.datetime({ offset: true }).exactOptional(),
        created_after: z.iso.datetime({ offset: true }).exactOptional(),
        completed_before: z.iso.datetime({ offset: true }).exactOptional(),
        completed_after: z.iso.datetime({ offset: true }).exactOptional(),
        created_before_queue: z.iso.datetime({ offset: true }).exactOptional(),
        created_after_queue: z.iso.datetime({ offset: true }).exactOptional(),
        running: z.stringbool().exactOptional(),
        scheduled_for_before_now: z.stringbool().exactOptional(),
        job_kinds: z.string().exactOptional(),
        suspended: z.stringbool().exactOptional(),
        args: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        result: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        is_skipped: z.stringbool().exactOptional(),
        resolved: z.stringbool().exactOptional(),
        is_flow_step: z.stringbool().exactOptional(),
        has_null_parent: z.stringbool().exactOptional(),
        success: z.stringbool().exactOptional(),
        status: z.enum(['success', 'failure', 'canceled', 'skipped']).exactOptional(),
        all_workspaces: z.stringbool().exactOptional(),
        is_not_schedule: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(z.string())),
  getWWorkspaceJobsQueueListFilteredUuids: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/queue/list_filtered_uuids',
      tags: ['job'],
      summary: 'get the ids of all queued jobs matching the given filters',
      successDescription: 'uuids of jobs',
    })
    .input(
      z.object({
        workspace: z.string(),
        order_desc: z.stringbool().exactOptional(),
        created_by: z.string().exactOptional(),
        parent_job: z.uuid().exactOptional(),
        script_path_exact: z.string().exactOptional(),
        script_path_start: z.string().exactOptional(),
        schedule_path: z.string().exactOptional(),
        script_hash: z.string().exactOptional(),
        started_before: z.iso.datetime({ offset: true }).exactOptional(),
        started_after: z.iso.datetime({ offset: true }).exactOptional(),
        success: z.stringbool().exactOptional(),
        scheduled_for_before_now: z.stringbool().exactOptional(),
        job_kinds: z.string().exactOptional(),
        suspended: z.stringbool().exactOptional(),
        running: z.stringbool().exactOptional(),
        args: z.string().exactOptional(),
        result: z.string().exactOptional(),
        allow_wildcards: z.stringbool().exactOptional(),
        tag: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        concurrency_key: z.string().exactOptional(),
        has_null_parent: z.stringbool().exactOptional(),
        all_workspaces: z.stringbool().exactOptional(),
        is_not_schedule: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(z.string())),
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
    .input(z.object({ workspace: z.string(), id: z.uuid() })),
  postWWorkspaceJobsQueueCancelSelection: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/queue/cancel_selection',
      tags: ['job'],
      summary: 'cancel jobs based on the given uuids',
      successDescription: 'uuids of canceled jobs',
    })
    .input(
      z.object({
        workspace: z.string(),
        force_cancel: z.stringbool().exactOptional(),
        all_workspaces: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(z.string())),
  getWWorkspaceJobsGetOtelTracesId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/get_otel_traces/{id}',
      tags: ['job'],
      summary: 'get OpenTelemetry traces for a job',
      successDescription: 'list of OTEL Span objects (compatible with OpenTelemetry Span proto)',
    })
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .output(z.array(z.object({}))),
  postWWorkspaceTriggerTriggerKindResumeSuspendedTriggerJobsTriggerPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/trigger/{trigger_kind}/resume_suspended_trigger_jobs/{trigger_path}',
      tags: ['trigger'],
      summary: 'resume all suspended jobs for a specific trigger',
      successDescription: 'confirmation message',
    })
    .input(
      z.object({
        workspace: z.string(),
        trigger_kind: JobTriggerKindSchema,
        trigger_path: z.string(),
        job_ids: z
          .array(z.uuid())
          .meta({
            description:
              'Optional list of specific job UUIDs to reassign. If not provided, all suspended jobs for the trigger will be reassigned.',
          })
          .exactOptional(),
      }),
    )
    .output(z.string()),
  postWWorkspaceTriggerTriggerKindCancelSuspendedTriggerJobsTriggerPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/trigger/{trigger_kind}/cancel_suspended_trigger_jobs/{trigger_path}',
      tags: ['trigger'],
      summary: 'cancel all suspended jobs for a specific trigger',
      successDescription: 'confirmation message',
    })
    .input(
      z.object({
        workspace: z.string(),
        trigger_kind: JobTriggerKindSchema,
        trigger_path: z.string(),
        job_ids: z
          .array(z.uuid())
          .meta({
            description:
              'Optional list of specific job UUIDs to cancel. If not provided, all suspended jobs for the trigger will be canceled.',
          })
          .exactOptional(),
      }),
    )
    .output(z.string()),
  getWWorkspaceJobsCompletedList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/completed/list',
      tags: ['job'],
      summary: 'list all completed jobs',
      successDescription: 'All completed jobs',
    })
    .input(
      z.object({
        workspace: z.string(),
        order_desc: z.stringbool().exactOptional(),
        created_by: z.string().exactOptional(),
        label: z.string().exactOptional(),
        worker: z.string().exactOptional(),
        parent_job: z.uuid().exactOptional(),
        script_path_exact: z.string().exactOptional(),
        script_path_start: z.string().exactOptional(),
        schedule_path: z.string().exactOptional(),
        script_hash: z.string().exactOptional(),
        started_before: z.iso.datetime({ offset: true }).exactOptional(),
        started_after: z.iso.datetime({ offset: true }).exactOptional(),
        success: z.stringbool().exactOptional(),
        status: z.enum(['success', 'failure', 'canceled', 'skipped']).exactOptional(),
        job_kinds: z.string().exactOptional(),
        args: z.string().exactOptional(),
        result: z.string().exactOptional(),
        allow_wildcards: z.stringbool().exactOptional(),
        tag: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        is_skipped: z.stringbool().exactOptional(),
        resolved: z.stringbool().exactOptional(),
        is_flow_step: z.stringbool().exactOptional(),
        has_null_parent: z.stringbool().exactOptional(),
        is_not_schedule: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(CompletedJobSchema)),
  getWWorkspaceJobsCompletedExport: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/completed/export',
      tags: ['job'],
      summary: 'export all completed jobs for backup/migration',
      successDescription: 'All completed jobs exported',
    })
    .input(
      z.object({
        workspace: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(ExportableCompletedJobSchema)),
  postWWorkspaceJobsCompletedImport: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/completed/import',
      tags: ['job'],
      summary: 'import completed jobs from backup/migration',
      successDescription: 'Successfully imported completed jobs',
    })
    .input(z.object({ workspace: z.string() })),
  getWWorkspaceJobsQueueExport: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/queue/export',
      tags: ['job'],
      summary: 'export all queued jobs for backup/migration',
      successDescription: 'All queued jobs exported',
    })
    .input(
      z.object({
        workspace: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(ExportableQueuedJobSchema)),
  postWWorkspaceJobsQueueImport: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/queue/import',
      tags: ['job'],
      summary: 'import queued jobs from backup/migration',
      successDescription: 'Successfully imported queued jobs',
    })
    .input(z.object({ workspace: z.string() })),
  postWWorkspaceJobsDelete: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/delete',
      tags: ['job'],
      summary: 'delete jobs by IDs from all related tables',
      successDescription: 'Successfully deleted jobs',
    })
    .input(z.object({ workspace: z.string() })),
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
      z.object({
        workspace: z.string(),
        folder: z.string().exactOptional(),
        failed_ids_kind: z.enum(['script', 'flow', 'agent']).exactOptional(),
        failed_ids_path: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        window_hours: z.int(),
        capped: z
          .boolean()
          .meta({
            description:
              'the window holds more runs than were read, so counts cover the newest ones only',
          }),
        total_runs: z.int(),
        failed_runs: z.int(),
        failing_items: z.int(),
        running_items: z.int(),
        items: z.array(
          z.object({
            path: z.string(),
            kind: z.enum(['script', 'flow', 'agent']),
            summary: z.string().exactOptional(),
            status: RecentRunStatusSchema,
            failed_runs: z
              .int()
              .meta({
                description:
                  'unresolved failed runs of the item over the whole window, not only those in runs',
              }),
            failed_run_ids: z
              .array(z.uuid())
              .meta({
                description:
                  'the ids of those failed runs, only for the item named by failed_ids_kind and failed_ids_path',
              })
              .exactOptional(),
            runs: z.array(
              z.object({
                id: z.uuid(),
                status: RecentRunStatusSchema,
                ran_at: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'when the run started, or was created for one that has not reported a start',
                  }),
                duration_ms: z.int().exactOptional(),
              }),
            ),
          }),
        ),
        hidden_items: z
          .array(RecentRunHiddenItemSchema)
          .meta({
            description:
              'the items the caller hid, within the folder, whether or not they ran in the window; their runs are left out of items and of every count',
          }),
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
      z.object({
        workspace: z.string(),
        items: z.array(z.object({ kind: z.enum(['script', 'flow', 'agent']), path: z.string() })),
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
      z.object({
        workspace: z.string(),
        items: z.array(z.object({ kind: z.enum(['script', 'flow', 'agent']), path: z.string() })),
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
      z.object({
        workspace: z.string(),
        created_by: z.string().exactOptional(),
        label: z.string().exactOptional(),
        worker: z.string().exactOptional(),
        parent_job: z.uuid().exactOptional(),
        script_path_exact: z.string().exactOptional(),
        script_path_start: z.string().exactOptional(),
        schedule_path: z.string().exactOptional(),
        script_hash: z.string().exactOptional(),
        started_before: z.iso.datetime({ offset: true }).exactOptional(),
        started_after: z.iso.datetime({ offset: true }).exactOptional(),
        created_before: z.iso.datetime({ offset: true }).exactOptional(),
        created_after: z.iso.datetime({ offset: true }).exactOptional(),
        completed_before: z.iso.datetime({ offset: true }).exactOptional(),
        completed_after: z.iso.datetime({ offset: true }).exactOptional(),
        created_before_queue: z.iso.datetime({ offset: true }).exactOptional(),
        created_after_queue: z.iso.datetime({ offset: true }).exactOptional(),
        running: z.stringbool().exactOptional(),
        scheduled_for_before_now: z.stringbool().exactOptional(),
        job_kinds: z.string().exactOptional(),
        suspended: z.stringbool().exactOptional(),
        args: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        result: z.string().exactOptional(),
        allow_wildcards: z.stringbool().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        trigger_kind: z.string().exactOptional(),
        is_skipped: z.stringbool().exactOptional(),
        resolved: z.stringbool().exactOptional(),
        is_flow_step: z.stringbool().exactOptional(),
        has_null_parent: z.stringbool().exactOptional(),
        success: z.stringbool().exactOptional(),
        status: z.enum(['success', 'failure', 'canceled', 'skipped']).exactOptional(),
        all_workspaces: z.stringbool().exactOptional(),
        is_not_schedule: z.stringbool().exactOptional(),
        excludes_entrypoint_override: z.stringbool().exactOptional(),
        broad_filter: z.string().exactOptional(),
      }),
    )
    .output(z.array(JobSchema)),
  getJobsDbClock: oc
    .route({
      method: 'GET',
      path: '/jobs/db_clock',
      tags: ['job'],
      summary: 'get db clock',
      successDescription: 'the timestamp of the db that can be used to compute the drift',
    })
    .output(z.int()),
  getJobsCompletedCountByTag: oc
    .route({
      method: 'GET',
      path: '/jobs/completed/count_by_tag',
      tags: ['job'],
      summary: 'Count jobs by tag',
      successDescription: 'Job counts by tag',
    })
    .input(
      z.object({
        horizon_secs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        workspace_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.object({ tag: z.string(), count: z.int() }))),
  getWWorkspaceJobsUGetId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs_u/get/{id}',
      tags: ['job'],
      summary: 'get job',
      successDescription: 'job details',
    })
    .input(
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        no_logs: z.stringbool().exactOptional(),
        no_code: z.stringbool().exactOptional(),
        approval_token: z.string().exactOptional(),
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
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .output(z.string()),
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
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .output(z.boolean()),
  getWWorkspaceJobsUGetLogsId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs_u/get_logs/{id}',
      tags: ['job'],
      summary: 'get job logs',
      successDescription: 'job details',
    })
    .input(
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        remove_ansi_warnings: z.stringbool().exactOptional(),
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
    .input(z.object({ workspace: z.string(), id: z.uuid() })),
  getWWorkspaceJobsUGetFlowAllLogsStructuredId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs_u/get_flow_all_logs_structured/{id}',
      tags: ['job'],
      summary: 'get all logs for a flow job in a structured format',
      successDescription: 'structured logs of all flow steps, one entry per job',
    })
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .output(
      z.array(
        z.object({
          job_id: z.string(),
          label: z
            .string()
            .meta({
              description: "human-readable label describing the job's position in the flow tree",
            }),
          kind: z.string().meta({ description: 'job kind (script, flow, forloopflow, ...)' }),
          flow_step_id: z.string().nullable().exactOptional(),
          step_path: z
            .string()
            .nullable()
            .meta({ description: 'materialized step path (e.g. "a/b")' })
            .exactOptional(),
          depth: z.int().meta({ description: 'depth in the flow tree (0 for the root flow job)' }),
          parent_module_type: z
            .string()
            .nullable()
            .meta({ description: 'parent module type (forloopflow, branchall, ...)' })
            .exactOptional(),
          sibling_index: z
            .int()
            .meta({
              description: '1-based index of this job among siblings sharing the same step',
            }),
          sibling_count: z
            .int()
            .meta({ description: 'total number of siblings sharing the same step' }),
          logs: z.string(),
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
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        max_result_len: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        step: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        enclosing_job: z
          .uuid()
          .meta({
            description:
              'set when the requested job is itself a step of a larger flow run; id of the flow run directly enclosing it',
          })
          .exactOptional(),
        entries: z.array(
          z.object({
            job_id: z.string(),
            label: z
              .string()
              .meta({
                description: "human-readable label describing the job's position in the flow tree",
              }),
            kind: z.string().meta({ description: 'job kind (script, flow, forloopflow, ...)' }),
            flow_step_id: z.string().nullable().exactOptional(),
            step_path: z
              .string()
              .nullable()
              .meta({ description: 'materialized step path (e.g. "a/b")' })
              .exactOptional(),
            depth: z
              .int()
              .meta({ description: 'depth in the flow tree (0 for the root flow job)' }),
            parent_module_type: z
              .string()
              .nullable()
              .meta({ description: 'parent module type (forloopflow, branchall, ...)' })
              .exactOptional(),
            sibling_index: z
              .int()
              .meta({
                description: '1-based index of this job among siblings sharing the same step',
              }),
            sibling_count: z
              .int()
              .meta({ description: 'total number of siblings sharing the same step' }),
            status: z.enum([
              'success',
              'failure',
              'canceled',
              'skipped',
              'suspended',
              'running',
              'queued',
            ]),
            success: z.boolean().exactOptional(),
            duration_ms: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .exactOptional(),
            started_at: z.iso.datetime({ offset: true }).exactOptional(),
            result_prefix: z
              .string()
              .meta({
                description:
                  'result JSON text truncated to the per-entry budget; absent until the job has completed',
              })
              .exactOptional(),
            result_length: z
              .int()
              .meta({
                description:
                  'full length in characters of the result JSON text (greater than the prefix length when truncated)',
              })
              .exactOptional(),
          }),
        ),
        truncated: z
          .boolean()
          .meta({
            description:
              'true when the tree has more jobs than the entry cap; entries then hold the depth-first prefix',
          })
          .exactOptional(),
        scope_filtered: z
          .boolean()
          .meta({
            description:
              "true when the caller's token is tag-scoped; steps running on other tags are omitted",
          })
          .exactOptional(),
        step_error: z
          .string()
          .meta({
            description:
              'set when step was provided but could not be resolved; a diagnostic listing available step ids or iteration statuses',
          })
          .exactOptional(),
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
    .input(z.object({ workspace: z.string(), id: z.uuid() })),
  getWWorkspaceJobsUGetArgsId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs_u/get_args/{id}',
      tags: ['job'],
      summary: 'get job args',
      successDescription: 'job args',
    })
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .output(z.any()),
  postWWorkspaceJobsUQueueGetStartedAtByIds: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs_u/queue/get_started_at_by_ids',
      tags: ['job'],
      summary: 'get started at by ids',
      successDescription: 'started at by ids',
    })
    .input(z.object({ workspace: z.string() }))
    .output(z.array(z.iso.datetime({ offset: true }))),
  getWWorkspaceJobsUGetupdateId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs_u/getupdate/{id}',
      tags: ['job'],
      summary: 'get job updates',
      successDescription: 'job details',
    })
    .input(
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        running: z.stringbool().exactOptional(),
        log_offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        stream_offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        get_progress: z.stringbool().exactOptional(),
        no_logs: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z.object({
        running: z.boolean().exactOptional(),
        completed: z.boolean().exactOptional(),
        new_logs: z.string().exactOptional(),
        log_offset: z.int().exactOptional(),
        mem_peak: z.int().exactOptional(),
        progress: z.int().exactOptional(),
        stream_offset: z.int().exactOptional(),
        new_result_stream: z.string().exactOptional(),
        flow_status: FlowStatusSchema.exactOptional(),
        workflow_as_code_status: WorkflowStatusSchema.exactOptional(),
      }),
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
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        running: z.stringbool().exactOptional(),
        log_offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        stream_offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        get_progress: z.stringbool().exactOptional(),
        only_result: z.stringbool().exactOptional(),
        no_logs: z.stringbool().exactOptional(),
        fast: z.stringbool().exactOptional(),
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
    .input(z.object({ workspace: z.string(), path: z.string() })),
  getWWorkspaceJobsUGetFlowDebugInfoId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs_u/get_flow_debug_info/{id}',
      tags: ['job'],
      summary: 'get flow debug info',
      successDescription: 'flow debug info details',
    })
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .output(z.any()),
  getWWorkspaceJobsUCompletedGetId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs_u/completed/get/{id}',
      tags: ['job'],
      summary: 'get completed job',
      successDescription: 'job details',
    })
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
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
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        suspended_job: z.string().exactOptional(),
        resume_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        secret: z.string().exactOptional(),
        approver: z.string().exactOptional(),
      }),
    )
    .output(z.any()),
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
    .input(z.object({ workspace: z.string(), id: z.uuid(), json_path: z.string().exactOptional() }))
    .output(
      z.object({
        type: z
          .string()
          .meta({ description: 'the JSON type of the value (object, array, string, ...)' }),
        length: z.int().meta({ description: "characters in the value's JSON text" }),
        keys: z
          .array(z.string())
          .meta({ description: 'up to 20 of the keys, for an object' })
          .exactOptional(),
        item_count: z
          .int()
          .meta({ description: 'the number of elements, for a list' })
          .exactOptional(),
        items: z
          .array(z.object({ length: z.int(), keys: z.array(z.string()).exactOptional() }))
          .meta({ description: 'the first 100 elements, for a list' })
          .exactOptional(),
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
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        get_started: z.stringbool().exactOptional(),
        wait_for_child: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z.object({
        completed: z.boolean(),
        result: z.any(),
        success: z.boolean().exactOptional(),
        started: z.boolean().exactOptional(),
        is_skipped: z
          .boolean()
          .meta({
            description:
              'set when the job is completed; true if it ended as skipped (also counted as success)',
          })
          .exactOptional(),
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
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .output(
      z.object({
        created_at: z.iso.datetime({ offset: true }),
        started_at: z.iso.datetime({ offset: true }).exactOptional(),
        duration_ms: z.int().exactOptional(),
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
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .output(
      z.array(
        z.object({
          subscriber_path: z.string(),
          asset_kind: z.enum([
            's3object',
            'resource',
            'variable',
            'ducklake',
            'datatable',
            'volume',
            'dbt',
          ]),
          asset_path: z.string(),
          outcome: z.enum(['dispatched', 'join_pending', 'skipped']),
          child_job_id: z.uuid().exactOptional(),
          partition: z.string().exactOptional(),
          received_inputs: z.int().exactOptional(),
          required_inputs: z.int().exactOptional(),
          debounce_s: z.int().exactOptional(),
          reason: z.string().exactOptional(),
          created_at: z.iso.datetime({ offset: true }),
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
      z.object({
        workspace: z.string(),
        path_start: z.string(),
        created_after: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          producer_job_id: z.uuid(),
          child_job_id: z
            .uuid()
            .meta({ description: 'Set for `dispatched`; absent for `join_pending` inputs.' })
            .exactOptional(),
          subscriber_path: z.string(),
          outcome: z.enum(['dispatched', 'join_pending']),
          asset_kind: z.enum([
            's3object',
            'resource',
            'variable',
            'ducklake',
            'datatable',
            'volume',
            'dbt',
          ]),
          asset_path: z.string(),
          created_at: z.iso.datetime({ offset: true }),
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
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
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
      z.object({
        workspace: z.string(),
        job_ids: z.array(z.uuid()).max(1000),
        note: z
          .string()
          .max(2000)
          .meta({
            description:
              "a person's explanation of why the failure is considered handled. Enterprise-only: ignored outside enterprise",
          })
          .exactOptional(),
        superseded_by: z
          .uuid()
          .meta({
            description:
              "id of a later successful run of the same runnable that supersedes the failure. Verified server-side, and the resulting note is the server's own wording, so it is recorded regardless of licence. A claim that cannot be verified resolves nothing",
          })
          .exactOptional(),
      }),
    )
    .output(z.array(z.uuid())),
  postWWorkspaceJobsCompletedUnresolve: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/completed/unresolve',
      tags: ['job'],
      summary: 'remove the resolution of failed jobs',
      successDescription: 'ids of the jobs that were unresolved',
    })
    .input(z.object({ workspace: z.string(), job_ids: z.array(z.uuid()).max(1000) }))
    .output(z.array(z.uuid())),
  postWWorkspaceJobsUQueueCancelId: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs_u/queue/cancel/{id}',
      tags: ['job'],
      summary: 'cancel queued or running job',
      successDescription: 'job canceled',
    })
    .input(z.object({ workspace: z.string(), id: z.uuid(), reason: z.string().exactOptional() })),
  postWWorkspaceJobsUQueueCancelPersistentPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs_u/queue/cancel_persistent/{path}',
      tags: ['job'],
      summary: 'cancel all queued jobs for persistent script',
      successDescription: 'persistent job scaled down to zero',
    })
    .input(
      z.object({ workspace: z.string(), path: z.string(), reason: z.string().exactOptional() }),
    ),
  postWWorkspaceJobsUQueueForceCancelId: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs_u/queue/force_cancel/{id}',
      tags: ['job'],
      summary: 'force cancel queued job',
      successDescription: 'job canceled',
    })
    .input(z.object({ workspace: z.string(), id: z.uuid(), reason: z.string().exactOptional() })),
  getWWorkspaceJobsQueuePositionScheduledFor: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/queue/position/{scheduled_for}',
      tags: ['job'],
      summary: 'get queue position for a job',
      successDescription: 'queue position information',
    })
    .input(
      z.object({
        workspace: z.string(),
        scheduled_for: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: 'The scheduled for timestamp in milliseconds' }),
      }),
    )
    .output(
      z.object({
        position: z
          .int()
          .meta({
            description: 'The position in queue (1-based), null if not in queue or already running',
          })
          .exactOptional(),
      }),
    ),
  getWWorkspaceJobsQueueScheduledForId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/queue/scheduled_for/{id}',
      tags: ['job'],
      summary: 'get scheduled for timestamp for a job',
      successDescription: 'scheduled for timestamp',
    })
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .output(z.int()),
  getWWorkspaceJobsJobSignatureIdResumeId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/job_signature/{id}/{resume_id}',
      tags: ['job'],
      summary: 'create an HMac signature given a job id and a resume id',
      successDescription: 'job signature',
    })
    .input(
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        resume_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        approver: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        resume_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        approver: z.string().exactOptional(),
        flow_level: z.stringbool().exactOptional(),
      }),
    )
    .output(z.object({ approvalPage: z.string(), resume: z.string(), cancel: z.string() })),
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
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        step_key: z.string(),
        approver: z.string().exactOptional(),
      }),
    )
    .output(z.object({ approvalPage: z.string(), resume: z.string(), cancel: z.string() })),
  getWWorkspaceJobsSlackApprovalId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/jobs/slack_approval/{id}',
      tags: ['job'],
      summary: 'generate interactive slack approval for suspended job',
      successDescription: 'Interactive slack approval message sent successfully',
    })
    .input(
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        approver: z.string().exactOptional(),
        message: z.string().exactOptional(),
        slack_resource_path: z.string(),
        channel_id: z.string(),
        flow_step_id: z.string(),
        default_args_json: z.string().exactOptional(),
        dynamic_enums_json: z.string().exactOptional(),
        resume_button_text: z.string().exactOptional(),
        cancel_button_text: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        approver: z.string().exactOptional(),
        message: z.string().exactOptional(),
        team_name: z.string(),
        channel_name: z.string(),
        flow_step_id: z.string(),
        default_args_json: z.string().exactOptional(),
        dynamic_enums_json: z.string().exactOptional(),
        resume_button_text: z.string().exactOptional(),
        cancel_button_text: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        job_id: z.uuid(),
        payload: z
          .any()
          .meta({
            description:
              "payload to send to the resumed job. On a denial, a string `reason` in it is shown in the step's error and the audit log.\n",
          })
          .exactOptional(),
        approval_token: z
          .string()
          .meta({ description: 'approval token for unauthenticated access' })
          .exactOptional(),
        approved: z
          .boolean()
          .default(true)
          .meta({ description: 'whether to approve (true) or cancel (false) the job' })
          .exactOptional(),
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
    .input(z.object({ workspace: z.string(), job_id: z.uuid(), token: z.string().exactOptional() }))
    .output(
      z.object({
        flow_id: z.uuid(),
        form_schema: z
          .any()
          .meta({ description: 'form schema for the approval step' })
          .exactOptional(),
        description: z
          .any()
          .meta({ description: 'description of the approval step' })
          .exactOptional(),
        approval_conditions: z
          .object({
            user_auth_required: z.boolean(),
            user_groups_required: z.array(z.string()),
            self_approval_disabled: z.boolean(),
          })
          .exactOptional(),
        can_approve: z
          .boolean()
          .meta({ description: 'whether the current user/token holder can approve' }),
        user_auth_required: z
          .boolean()
          .meta({ description: 'whether user authentication is required to approve' }),
        hide_cancel: z
          .boolean()
          .meta({ description: 'whether to hide the cancel button in the UI' })
          .exactOptional(),
        skin: z
          .enum(['detailed', 'minimal'])
          .meta({ description: 'how the approval page presents the request' }),
        step_summary: z
          .string()
          .meta({ description: 'summary of the approval step, for the page title' })
          .exactOptional(),
        flow_summary: z
          .string()
          .meta({ description: 'summary of the flow or workflow the approval belongs to' })
          .exactOptional(),
        required_events: z
          .int()
          .meta({ description: 'approvals the step requires; absent for a workflow as code' })
          .exactOptional(),
        approvers: z.array(
          z.object({
            resume_id: z.int(),
            approver: z.string(),
            approved_at: z.iso.datetime({ offset: true }).exactOptional(),
            approved: z.boolean().exactOptional(),
          }),
        ),
        view_token: z
          .string()
          .meta({
            description:
              "Share-read-link token for the flow. An authenticated workspace member can append it as a `view_token` query param on the run page to read a flow they don't otherwise have access to.",
          })
          .exactOptional(),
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
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        resume_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        signature: z.string(),
        payload: z.string().exactOptional(),
        approver: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        resume_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        signature: z.string(),
        approver: z.string().exactOptional(),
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
    .input(z.object({ workspace: z.string(), id: z.uuid(), key: z.string() }))
    .output(z.any()),
  postWWorkspaceJobsFlowUserStatesIdKey: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/flow/user_states/{id}/{key}',
      tags: ['job'],
      summary: 'set flow user state at a given key',
      successDescription: 'flow user state updated',
    })
    .input(z.object({ workspace: z.string(), id: z.uuid(), key: z.string() })),
  postWWorkspaceJobsFlowResumeId: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/jobs/flow/resume/{id}',
      tags: ['job'],
      summary: 'resume a job for a suspended flow as an owner',
      successStatus: 201,
      successDescription: 'job resumed',
    })
    .input(z.object({ workspace: z.string(), id: z.uuid() })),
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
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        resume_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        signature: z.string(),
        approver: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        resume_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        signature: z.string(),
        approver: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        resume_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        signature: z.string(),
        approver: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        job: JobSchema,
        approvers: z.array(
          z.object({
            resume_id: z.int(),
            approver: z.string(),
            approved_at: z.iso.datetime({ offset: true }).exactOptional(),
            approved: z.boolean().exactOptional(),
          }),
        ),
        view_token: z
          .string()
          .meta({
            description:
              "Share-read-link token for the parent flow. An authenticated workspace member can append it as a `view_token` query param on the run page to read a flow they don't otherwise have access to.",
          })
          .exactOptional(),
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
      z.object({
        schedule: z.string(),
        timezone: z.string(),
        cron_version: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.iso.datetime({ offset: true }))),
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
      z.object({
        workspace: z.string(),
        path: z
          .string()
          .meta({
            description:
              'The unique Windmill path for this schedule. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`.',
          }),
        schedule: z
          .string()
          .meta({
            description:
              "Cron expression with 6 fields (seconds, minutes, hours, day of month, month, day of week). Example '0 0 12 * * *' for daily at noon",
          }),
        timezone: z
          .string()
          .meta({
            description:
              "IANA timezone for the schedule (e.g., 'UTC', 'Europe/Paris', 'America/New_York')",
          }),
        script_path: z
          .string()
          .meta({ description: 'Path to the script or flow to execute when triggered' }),
        is_flow: z
          .boolean()
          .meta({
            description: 'True if script_path points to a flow, false if it points to a script',
          }),
        args: ScriptArgsSchema,
        enabled: z
          .boolean()
          .meta({ description: 'Whether the schedule is currently active and will trigger jobs' })
          .exactOptional(),
        on_failure: z
          .string()
          .nullable()
          .meta({ description: 'Path to a script or flow to run when the scheduled job fails' })
          .exactOptional(),
        on_failure_times: z
          .number()
          .nullable()
          .meta({
            description:
              'Number of consecutive failures before the on_failure handler is triggered (default 1)',
          })
          .exactOptional(),
        on_failure_exact: z
          .boolean()
          .nullable()
          .meta({
            description:
              'If true, trigger on_failure handler only on exactly N failures, not on every failure after N',
          })
          .exactOptional(),
        on_failure_extra_args: ScriptArgsSchema.exactOptional(),
        on_recovery: z
          .string()
          .nullable()
          .meta({
            description:
              'Path to a script or flow to run when the schedule recovers after failures',
          })
          .exactOptional(),
        on_recovery_times: z
          .number()
          .nullable()
          .meta({
            description:
              'Number of consecutive successes before the on_recovery handler is triggered (default 1)',
          })
          .exactOptional(),
        on_recovery_extra_args: ScriptArgsSchema.exactOptional(),
        on_success: z
          .string()
          .nullable()
          .meta({ description: 'Path to a script or flow to run after each successful execution' })
          .exactOptional(),
        on_success_extra_args: ScriptArgsSchema.exactOptional(),
        ws_error_handler_muted: z
          .boolean()
          .meta({
            description:
              "If true, the workspace-level error handler will not be triggered for this schedule's failures",
          })
          .exactOptional(),
        retry: RetrySchema.exactOptional(),
        no_flow_overlap: z
          .boolean()
          .meta({
            description:
              "If true, skip this schedule's execution if the previous run is still in progress (prevents concurrent runs)",
          })
          .exactOptional(),
        summary: z
          .string()
          .nullable()
          .meta({ description: 'Short summary describing the purpose of this schedule' })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Detailed description of what this schedule does' })
          .exactOptional(),
        tag: z
          .string()
          .nullable()
          .meta({ description: 'Worker tag to route jobs to specific worker groups' })
          .exactOptional(),
        paused_until: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'ISO 8601 datetime until which the schedule is paused. Schedule resumes automatically after this time',
          })
          .exactOptional(),
        cron_version: z
          .string()
          .nullable()
          .meta({
            description:
              "Cron parser version. Use 'v2' for extended syntax with additional features",
          })
          .exactOptional(),
        dynamic_skip: z
          .string()
          .nullable()
          .meta({
            description:
              'Path to a script that validates scheduled datetimes. Receives scheduled_for datetime and returns boolean to skip (true) or run (false)',
          })
          .exactOptional(),
        permissioned_as: z
          .string()
          .meta({
            description:
              'The user or group this schedule runs as. Used during deployment to preserve the original schedule owner.',
          })
          .exactOptional(),
        preserve_permissioned_as: z
          .boolean()
          .meta({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
          })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        schedule: z
          .string()
          .meta({
            description:
              "Cron expression with 6 fields (seconds, minutes, hours, day of month, month, day of week). Example '0 0 12 * * *' for daily at noon",
          }),
        timezone: z
          .string()
          .meta({
            description:
              "IANA timezone for the schedule (e.g., 'UTC', 'Europe/Paris', 'America/New_York')",
          }),
        args: ScriptArgsSchema,
        on_failure: z
          .string()
          .nullable()
          .meta({ description: 'Path to a script or flow to run when the scheduled job fails' })
          .exactOptional(),
        on_failure_times: z
          .number()
          .nullable()
          .meta({
            description:
              'Number of consecutive failures before the on_failure handler is triggered (default 1)',
          })
          .exactOptional(),
        on_failure_exact: z
          .boolean()
          .nullable()
          .meta({
            description:
              'If true, trigger on_failure handler only on exactly N failures, not on every failure after N',
          })
          .exactOptional(),
        on_failure_extra_args: ScriptArgsSchema.exactOptional(),
        on_recovery: z
          .string()
          .nullable()
          .meta({
            description:
              'Path to a script or flow to run when the schedule recovers after failures',
          })
          .exactOptional(),
        on_recovery_times: z
          .number()
          .nullable()
          .meta({
            description:
              'Number of consecutive successes before the on_recovery handler is triggered (default 1)',
          })
          .exactOptional(),
        on_recovery_extra_args: ScriptArgsSchema.exactOptional(),
        on_success: z
          .string()
          .nullable()
          .meta({ description: 'Path to a script or flow to run after each successful execution' })
          .exactOptional(),
        on_success_extra_args: ScriptArgsSchema.exactOptional(),
        ws_error_handler_muted: z
          .boolean()
          .meta({
            description:
              "If true, the workspace-level error handler will not be triggered for this schedule's failures",
          })
          .exactOptional(),
        retry: RetrySchema.exactOptional(),
        no_flow_overlap: z
          .boolean()
          .meta({
            description:
              "If true, skip this schedule's execution if the previous run is still in progress (prevents concurrent runs)",
          })
          .exactOptional(),
        summary: z
          .string()
          .nullable()
          .meta({ description: 'Short summary describing the purpose of this schedule' })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Detailed description of what this schedule does' })
          .exactOptional(),
        tag: z
          .string()
          .nullable()
          .meta({ description: 'Worker tag to route jobs to specific worker groups' })
          .exactOptional(),
        paused_until: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'ISO 8601 datetime until which the schedule is paused. Schedule resumes automatically after this time',
          })
          .exactOptional(),
        cron_version: z
          .string()
          .nullable()
          .meta({
            description:
              "Cron parser version. Use 'v2' for extended syntax with additional features",
          })
          .exactOptional(),
        dynamic_skip: z
          .string()
          .nullable()
          .meta({
            description:
              'Path to a script that validates scheduled datetimes. Receives scheduled_for datetime and returns boolean to skip (true) or run (false)',
          })
          .exactOptional(),
        permissioned_as: z
          .string()
          .nullable()
          .meta({
            description:
              "The user or group this schedule runs as (e.g., 'u/admin' or 'g/mygroup'). Only admins and wm_deployers can set this via preserve_permissioned_as.",
          })
          .exactOptional(),
        preserve_permissioned_as: z
          .boolean()
          .nullable()
          .meta({
            description:
              "If true and user is admin/wm_deployers, preserve the provided permissioned_as instead of using the deploying user's identity",
          })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        enabled: z.boolean(),
        force: z
          .boolean()
          .meta({
            description:
              'Bypass the parent-state conflict warning when enabling a schedule in a fork whose parent has the same path enabled.\n',
          })
          .exactOptional(),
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
    .input(z.object({ workspace: z.string(), path: z.string() })),
  getWWorkspaceSchedulesGetPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/schedules/get/{path}',
      tags: ['schedule'],
      summary: 'get schedule',
      successDescription: 'schedule deleted',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        get_draft: z.stringbool().exactOptional(),
      }),
    )
    .output(z.intersection(ScheduleSchema, UserDraftOverlaySchema)),
  getWWorkspaceSchedulesExistsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/schedules/exists/{path}',
      tags: ['schedule'],
      summary: 'does schedule exists',
      successDescription: 'schedule exists',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean()),
  getWWorkspaceSchedulesList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/schedules/list',
      tags: ['schedule'],
      summary: 'list schedules',
      successDescription: 'schedule list',
    })
    .input(
      z.object({
        workspace: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        args: z.string().exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.stringbool().exactOptional(),
        path_start: z.string().exactOptional(),
        schedule_path: z.string().exactOptional(),
        description: z.string().exactOptional(),
        summary: z.string().exactOptional(),
        broad_filter: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(ScheduleSchema)),
  getWWorkspaceSchedulesListWithJobs: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/schedules/list_with_jobs',
      tags: ['schedule'],
      summary: 'list schedules with last 20 jobs',
      successDescription: 'schedule list',
    })
    .input(
      z.object({
        workspace: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(ScheduleWJobsSchema)),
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
      z.object({
        workspace: z.string(),
        handler_type: z.enum(['error', 'recovery', 'success']),
        override_existing: z.boolean(),
        path: z.string().exactOptional(),
        extra_args: z.object({}).exactOptional(),
        number_of_occurence: z.int().exactOptional(),
        number_of_occurence_exact: z.boolean().exactOptional(),
        workspace_handler_muted: z.boolean().exactOptional(),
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
      z.object({
        workspace: z.string(),
        info: OpenapiV3InfoSchema.exactOptional(),
        url: z.string().exactOptional(),
        openapi_spec_format: OpenapiSpecFormatSchema.exactOptional(),
        http_route_filters: z.array(OpenapiHttpRouteFiltersSchema).exactOptional(),
        webhook_filters: z.array(WebhookFiltersSchema).exactOptional(),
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
      z.object({
        workspace: z.string(),
        info: OpenapiV3InfoSchema.exactOptional(),
        url: z.string().exactOptional(),
        openapi_spec_format: OpenapiSpecFormatSchema.exactOptional(),
        http_route_filters: z.array(OpenapiHttpRouteFiltersSchema).exactOptional(),
        webhook_filters: z.array(WebhookFiltersSchema).exactOptional(),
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
    .input(z.object({ workspace: z.string() })),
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
      z.object({
        workspace: z.string(),
        path: z
          .string()
          .meta({
            description:
              'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
          }),
        script_path: z
          .string()
          .meta({ description: 'Path to the script or flow to execute when triggered' }),
        route_path: z
          .string()
          .meta({
            description:
              "The URL route path that will trigger this endpoint (e.g., 'api/myendpoint'). Must NOT start with a /.",
          }),
        workspaced_route: z
          .boolean()
          .meta({ description: 'If true, the route includes the workspace ID in the path' })
          .exactOptional(),
        summary: z
          .string()
          .nullable()
          .meta({ description: 'Short summary describing the purpose of this trigger' })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Detailed description of what this trigger does' })
          .exactOptional(),
        static_asset_config: z
          .object({
            s3: z.string().meta({ description: 'S3 bucket path for static assets' }),
            storage: z
              .string()
              .meta({ description: 'Storage path for static assets' })
              .exactOptional(),
            filename: z
              .string()
              .meta({ description: 'Filename for the static asset' })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Configuration for serving static assets (s3 bucket, storage path, filename)',
          })
          .exactOptional(),
        is_flow: z
          .boolean()
          .meta({
            description: 'True if script_path points to a flow, false if it points to a script',
          }),
        http_method: HttpMethodSchema,
        authentication_resource_path: z
          .string()
          .nullable()
          .meta({
            description:
              'Path to the resource containing authentication configuration (for api_key, basic_http, custom_script, signature methods)',
          })
          .exactOptional(),
        is_async: z
          .boolean()
          .meta({ description: 'Deprecated, use request_type instead' })
          .exactOptional(),
        request_type: HttpRequestTypeSchema.exactOptional(),
        authentication_method: AuthenticationMethodSchema,
        is_static_website: z
          .boolean()
          .meta({
            description: 'If true, serves static files from S3/storage instead of running a script',
          }),
        wrap_body: z
          .boolean()
          .meta({ description: "If true, wraps the request body in a 'body' parameter" })
          .exactOptional(),
        mode: TriggerModeSchema.exactOptional(),
        raw_string: z
          .boolean()
          .meta({
            description:
              'If true, passes the request body as a raw string instead of parsing as JSON',
          })
          .exactOptional(),
        allowed_origins: z
          .array(z.string().max(256))
          .max(100)
          .nullable()
          .meta({
            description:
              "Origins allowed to call this route cross-origin, matched against the request's Origin header (ignoring case) and echoed back on a match. When set, the list governs both the preflight and the response, overriding any Access-Control-Allow-Origin the runnable returns via wm_headers. Use ['*'] to opt out of any restriction, including the http_route_default_allowed_origins instance setting. An empty list is not a configuration and resolves exactly as null does. When null, the instance setting applies, or Access-Control-Allow-Origin: * if it is unset. Ignored on a static website, which has no authentication of its own and so hands out public files: restricting which browsers may read them protects nothing while breaking cross-origin webfonts and fetches. A single-file static asset is not exempt, since it can carry an authentication_method.",
          })
          .exactOptional(),
        error_handler_path: z
          .string()
          .meta({
            description:
              'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
          })
          .exactOptional(),
        error_handler_args: ScriptArgsSchema.exactOptional(),
        retry: RetrySchema.exactOptional(),
        permissioned_as: z
          .string()
          .meta({
            description:
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
          })
          .exactOptional(),
        preserve_permissioned_as: z
          .boolean()
          .meta({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
          })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        script_path: z
          .string()
          .meta({ description: 'Path to the script or flow to execute when triggered' }),
        route_path: z
          .string()
          .meta({
            description:
              "The URL route path that will trigger this endpoint (e.g., 'api/myendpoint'). Must NOT start with a /.",
          })
          .exactOptional(),
        summary: z
          .string()
          .nullable()
          .meta({ description: 'Short summary describing the purpose of this trigger' })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Detailed description of what this trigger does' })
          .exactOptional(),
        workspaced_route: z
          .boolean()
          .meta({ description: 'If true, the route includes the workspace ID in the path' })
          .exactOptional(),
        static_asset_config: z
          .object({
            s3: z.string().meta({ description: 'S3 bucket path for static assets' }),
            storage: z
              .string()
              .meta({ description: 'Storage path for static assets' })
              .exactOptional(),
            filename: z
              .string()
              .meta({ description: 'Filename for the static asset' })
              .exactOptional(),
          })
          .nullable()
          .meta({
            description:
              'Configuration for serving static assets (s3 bucket, storage path, filename)',
          })
          .exactOptional(),
        authentication_resource_path: z
          .string()
          .nullable()
          .meta({
            description:
              'Path to the resource containing authentication configuration (for api_key, basic_http, custom_script, signature methods)',
          })
          .exactOptional(),
        is_flow: z
          .boolean()
          .meta({
            description: 'True if script_path points to a flow, false if it points to a script',
          }),
        http_method: HttpMethodSchema,
        is_async: z
          .boolean()
          .meta({ description: 'Deprecated, use request_type instead' })
          .exactOptional(),
        request_type: HttpRequestTypeSchema.exactOptional(),
        authentication_method: AuthenticationMethodSchema,
        is_static_website: z
          .boolean()
          .meta({
            description: 'If true, serves static files from S3/storage instead of running a script',
          }),
        wrap_body: z
          .boolean()
          .meta({ description: "If true, wraps the request body in a 'body' parameter" })
          .exactOptional(),
        raw_string: z
          .boolean()
          .meta({
            description:
              'If true, passes the request body as a raw string instead of parsing as JSON',
          })
          .exactOptional(),
        allowed_origins: z
          .array(z.string().max(256))
          .max(100)
          .nullable()
          .meta({
            description:
              "Origins allowed to call this route cross-origin, matched against the request's Origin header (ignoring case) and echoed back on a match. When set, the list governs both the preflight and the response, overriding any Access-Control-Allow-Origin the runnable returns via wm_headers. Use ['*'] to opt out of any restriction, including the http_route_default_allowed_origins instance setting. An empty list is not a configuration and resolves exactly as null does. When null, the instance setting applies, or Access-Control-Allow-Origin: * if it is unset. Ignored on a static website, which has no authentication of its own and so hands out public files: restricting which browsers may read them protects nothing while breaking cross-origin webfonts and fetches. A single-file static asset is not exempt, since it can carry an authentication_method.",
          })
          .exactOptional(),
        error_handler_path: z
          .string()
          .meta({
            description:
              'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
          })
          .exactOptional(),
        error_handler_args: ScriptArgsSchema.exactOptional(),
        retry: RetrySchema.exactOptional(),
        permissioned_as: z
          .string()
          .meta({
            description:
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
          })
          .exactOptional(),
        preserve_permissioned_as: z
          .boolean()
          .meta({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
          })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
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
    .input(z.object({ workspace: z.string(), path: z.string() })),
  getWWorkspaceHttpTriggersGetPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/http_triggers/get/{path}',
      tags: ['http_trigger'],
      summary: 'get http trigger',
      successDescription: 'http trigger deleted',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        get_draft: z.stringbool().exactOptional(),
      }),
    )
    .output(z.intersection(HttpTriggerSchema, UserDraftOverlaySchema)),
  getWWorkspaceHttpTriggersList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/http_triggers/list',
      tags: ['http_trigger'],
      summary: 'list http triggers',
      successDescription: 'http trigger list',
    })
    .input(
      z.object({
        workspace: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.stringbool().exactOptional(),
        path_start: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(HttpTriggerSchema)),
  getWWorkspaceHttpTriggersExistsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/http_triggers/exists/{path}',
      tags: ['http_trigger'],
      summary: 'does http trigger exists',
      successDescription: 'http trigger exists',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean()),
  postWWorkspaceHttpTriggersRouteExists: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/http_triggers/route_exists',
      tags: ['http_trigger'],
      summary: 'does route exists',
      successDescription: 'route exists',
    })
    .input(
      z.object({
        workspace: z.string(),
        route_path: z.string(),
        http_method: HttpMethodSchema,
        trigger_path: z.string().exactOptional(),
        workspaced_route: z.boolean().exactOptional(),
      }),
    )
    .output(z.boolean()),
  postWWorkspaceHttpTriggersSetmodePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/http_triggers/setmode/{path}',
      tags: ['http_trigger'],
      summary: 'enable/disable http trigger',
      successDescription: 'http trigger enable/disable',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        mode: TriggerModeSchema,
        force: z
          .boolean()
          .meta({
            description:
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
          })
          .exactOptional(),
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
      z.object({
        workspace: z.string(),
        path: z
          .string()
          .meta({
            description:
              'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
          }),
        script_path: z
          .string()
          .meta({
            description: 'Path to the script or flow to execute when a message is received',
          }),
        is_flow: z
          .boolean()
          .meta({
            description: 'True if script_path points to a flow, false if it points to a script',
          }),
        url: z
          .string()
          .meta({
            description:
              'The WebSocket URL to connect to (can be a static URL or computed by a runnable)',
          }),
        mode: TriggerModeSchema.exactOptional(),
        filters: z
          .array(TriggerFilterSchema)
          .meta({
            description:
              'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
          }),
        filter_logic: z
          .enum(['and', 'or'])
          .default('and')
          .meta({
            description:
              "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
          })
          .exactOptional(),
        run_on_filter_error: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
          })
          .exactOptional(),
        initial_messages: z
          .array(WebsocketTriggerInitialMessageSchema)
          .nullable()
          .meta({
            description:
              'Messages to send immediately after connecting (can be raw strings or computed by runnables)',
          })
          .exactOptional(),
        url_runnable_args: ScriptArgsSchema.exactOptional(),
        can_return_message: z
          .boolean()
          .meta({
            description:
              'If true, the script can return a message to send back through the WebSocket',
          }),
        can_return_error_result: z
          .boolean()
          .meta({ description: 'If true, error results are sent back through the WebSocket' }),
        heartbeat: WebsocketHeartbeatSchema.exactOptional(),
        error_handler_path: z
          .string()
          .meta({
            description:
              'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
          })
          .exactOptional(),
        error_handler_args: ScriptArgsSchema.exactOptional(),
        retry: RetrySchema.exactOptional(),
        permissioned_as: z
          .string()
          .meta({
            description:
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
          })
          .exactOptional(),
        preserve_permissioned_as: z
          .boolean()
          .meta({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
          })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        url: z
          .string()
          .meta({
            description:
              'The WebSocket URL to connect to (can be a static URL or computed by a runnable)',
          }),
        script_path: z
          .string()
          .meta({
            description: 'Path to the script or flow to execute when a message is received',
          }),
        is_flow: z
          .boolean()
          .meta({
            description: 'True if script_path points to a flow, false if it points to a script',
          }),
        filters: z
          .array(TriggerFilterSchema)
          .meta({
            description:
              'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
          }),
        filter_logic: z
          .enum(['and', 'or'])
          .default('and')
          .meta({
            description:
              "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
          })
          .exactOptional(),
        run_on_filter_error: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
          })
          .exactOptional(),
        initial_messages: z
          .array(WebsocketTriggerInitialMessageSchema)
          .nullable()
          .meta({
            description:
              'Messages to send immediately after connecting (can be raw strings or computed by runnables)',
          })
          .exactOptional(),
        url_runnable_args: ScriptArgsSchema.exactOptional(),
        can_return_message: z
          .boolean()
          .meta({
            description:
              'If true, the script can return a message to send back through the WebSocket',
          }),
        can_return_error_result: z
          .boolean()
          .meta({ description: 'If true, error results are sent back through the WebSocket' }),
        heartbeat: WebsocketHeartbeatSchema.exactOptional(),
        error_handler_path: z
          .string()
          .meta({
            description:
              'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
          })
          .exactOptional(),
        error_handler_args: ScriptArgsSchema.exactOptional(),
        retry: RetrySchema.exactOptional(),
        permissioned_as: z
          .string()
          .meta({
            description:
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
          })
          .exactOptional(),
        preserve_permissioned_as: z
          .boolean()
          .meta({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
          })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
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
    .input(z.object({ workspace: z.string(), path: z.string() })),
  getWWorkspaceWebsocketTriggersGetPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/websocket_triggers/get/{path}',
      tags: ['websocket_trigger'],
      summary: 'get websocket trigger',
      successDescription: 'websocket trigger deleted',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        get_draft: z.stringbool().exactOptional(),
      }),
    )
    .output(z.intersection(WebsocketTriggerSchema, UserDraftOverlaySchema)),
  getWWorkspaceWebsocketTriggersList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/websocket_triggers/list',
      tags: ['websocket_trigger'],
      summary: 'list websocket triggers',
      successDescription: 'websocket trigger list',
    })
    .input(
      z.object({
        workspace: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.stringbool().exactOptional(),
        path_start: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(WebsocketTriggerSchema)),
  getWWorkspaceWebsocketTriggersExistsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/websocket_triggers/exists/{path}',
      tags: ['websocket_trigger'],
      summary: 'does websocket trigger exists',
      successDescription: 'websocket trigger exists',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean()),
  postWWorkspaceWebsocketTriggersSetmodePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/websocket_triggers/setmode/{path}',
      tags: ['websocket_trigger'],
      summary: 'set enabled websocket trigger',
      successDescription: 'websocket trigger enabled set',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        mode: TriggerModeSchema,
        force: z
          .boolean()
          .meta({
            description:
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
          })
          .exactOptional(),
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
      z.object({
        workspace: z.string(),
        url: z.string(),
        url_runnable_args: ScriptArgsSchema.exactOptional(),
        can_return_message: z.boolean(),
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
      z.object({
        workspace: z.string(),
        path: z
          .string()
          .meta({
            description:
              'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
          }),
        script_path: z
          .string()
          .meta({
            description: 'Path to the script or flow to execute when a message is received',
          }),
        is_flow: z
          .boolean()
          .meta({
            description: 'True if script_path points to a flow, false if it points to a script',
          }),
        kafka_resource_path: z
          .string()
          .meta({ description: 'Path to the Kafka resource containing connection configuration' }),
        group_id: z.string().meta({ description: 'Kafka consumer group ID for this trigger' }),
        topics: z
          .array(z.string())
          .meta({ description: 'Array of Kafka topic names to subscribe to' }),
        filters: z
          .array(TriggerFilterSchema)
          .meta({
            description:
              'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
          }),
        filter_logic: z
          .enum(['and', 'or'])
          .default('and')
          .meta({
            description:
              "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
          })
          .exactOptional(),
        run_on_filter_error: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
          })
          .exactOptional(),
        auto_offset_reset: z
          .enum(['latest', 'earliest'])
          .default('latest')
          .meta({
            description: 'Initial offset behavior when consumer group has no committed offset.',
          })
          .exactOptional(),
        auto_commit: z
          .boolean()
          .default(true)
          .meta({
            description:
              'When true (default), offsets are committed automatically after receiving each message. When false, you must manually commit offsets using the commit_offsets endpoint.',
          })
          .exactOptional(),
        mode: TriggerModeSchema.exactOptional(),
        error_handler_path: z
          .string()
          .meta({
            description:
              'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
          })
          .exactOptional(),
        error_handler_args: ScriptArgsSchema.exactOptional(),
        retry: RetrySchema.exactOptional(),
        permissioned_as: z
          .string()
          .meta({
            description:
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
          })
          .exactOptional(),
        preserve_permissioned_as: z
          .boolean()
          .meta({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
          })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        kafka_resource_path: z
          .string()
          .meta({ description: 'Path to the Kafka resource containing connection configuration' }),
        group_id: z.string().meta({ description: 'Kafka consumer group ID for this trigger' }),
        topics: z
          .array(z.string())
          .meta({ description: 'Array of Kafka topic names to subscribe to' }),
        filters: z
          .array(TriggerFilterSchema)
          .meta({
            description:
              'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
          }),
        filter_logic: z
          .enum(['and', 'or'])
          .default('and')
          .meta({
            description:
              "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
          })
          .exactOptional(),
        run_on_filter_error: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
          })
          .exactOptional(),
        auto_offset_reset: z
          .enum(['latest', 'earliest'])
          .default('latest')
          .meta({
            description: 'Initial offset behavior when consumer group has no committed offset.',
          })
          .exactOptional(),
        auto_commit: z
          .boolean()
          .default(true)
          .meta({
            description:
              'When true (default), offsets are committed automatically after receiving each message. When false, you must manually commit offsets using the commit_offsets endpoint.',
          })
          .exactOptional(),
        script_path: z
          .string()
          .meta({
            description: 'Path to the script or flow to execute when a message is received',
          }),
        is_flow: z
          .boolean()
          .meta({
            description: 'True if script_path points to a flow, false if it points to a script',
          }),
        error_handler_path: z
          .string()
          .meta({
            description:
              'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
          })
          .exactOptional(),
        error_handler_args: ScriptArgsSchema.exactOptional(),
        retry: RetrySchema.exactOptional(),
        permissioned_as: z
          .string()
          .meta({
            description:
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
          })
          .exactOptional(),
        preserve_permissioned_as: z
          .boolean()
          .meta({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
          })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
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
    .input(z.object({ workspace: z.string(), path: z.string() })),
  getWWorkspaceKafkaTriggersGetPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/kafka_triggers/get/{path}',
      tags: ['kafka_trigger'],
      summary: 'get kafka trigger',
      successDescription: 'kafka trigger deleted',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        get_draft: z.stringbool().exactOptional(),
      }),
    )
    .output(z.intersection(KafkaTriggerSchema, UserDraftOverlaySchema)),
  getWWorkspaceKafkaTriggersList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/kafka_triggers/list',
      tags: ['kafka_trigger'],
      summary: 'list kafka triggers',
      successDescription: 'kafka trigger list',
    })
    .input(
      z.object({
        workspace: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.stringbool().exactOptional(),
        path_start: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(KafkaTriggerSchema)),
  getWWorkspaceKafkaTriggersExistsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/kafka_triggers/exists/{path}',
      tags: ['kafka_trigger'],
      summary: 'does kafka trigger exists',
      successDescription: 'kafka trigger exists',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean()),
  postWWorkspaceKafkaTriggersSetmodePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/kafka_triggers/setmode/{path}',
      tags: ['kafka_trigger'],
      summary: 'set enabled kafka trigger',
      successDescription: 'kafka trigger enabled set',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        mode: TriggerModeSchema,
        force: z
          .boolean()
          .meta({
            description:
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
          })
          .exactOptional(),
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
    .input(z.object({ workspace: z.string(), connection: z.object({}) })),
  postWWorkspaceKafkaTriggersResetOffsetsPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/kafka_triggers/reset_offsets/{path}',
      tags: ['kafka_trigger'],
      summary: 'reset kafka trigger offsets to earliest',
      successDescription: 'kafka trigger offsets reset successfully',
    })
    .input(z.object({ workspace: z.string(), path: z.string() })),
  postWWorkspaceKafkaTriggersCommitOffsetsPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/kafka_triggers/commit_offsets/{path}',
      tags: ['kafka_trigger'],
      summary: 'commit kafka offsets for a specific trigger',
      successDescription: 'kafka offsets committed successfully',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        topic: z.string(),
        partition: z.int32(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
      z.object({
        workspace: z.string(),
        path: z
          .string()
          .meta({
            description:
              'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
          }),
        script_path: z
          .string()
          .meta({
            description: 'Path to the script or flow to execute when a message is received',
          }),
        is_flow: z
          .boolean()
          .meta({
            description: 'True if script_path points to a flow, false if it points to a script',
          }),
        nats_resource_path: z
          .string()
          .meta({ description: 'Path to the NATS resource containing connection configuration' }),
        use_jetstream: z
          .boolean()
          .meta({ description: 'If true, uses NATS JetStream for durable message delivery' }),
        stream_name: z
          .string()
          .nullable()
          .meta({ description: 'JetStream stream name (required when use_jetstream is true)' })
          .exactOptional(),
        consumer_name: z
          .string()
          .nullable()
          .meta({ description: 'JetStream consumer name (required when use_jetstream is true)' })
          .exactOptional(),
        subjects: z
          .array(z.string())
          .meta({ description: 'Array of NATS subjects to subscribe to' }),
        mode: TriggerModeSchema.exactOptional(),
        error_handler_path: z
          .string()
          .meta({
            description:
              'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
          })
          .exactOptional(),
        error_handler_args: ScriptArgsSchema.exactOptional(),
        retry: RetrySchema.exactOptional(),
        permissioned_as: z
          .string()
          .meta({
            description:
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
          })
          .exactOptional(),
        preserve_permissioned_as: z
          .boolean()
          .meta({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
          })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        nats_resource_path: z
          .string()
          .meta({ description: 'Path to the NATS resource containing connection configuration' }),
        use_jetstream: z
          .boolean()
          .meta({ description: 'If true, uses NATS JetStream for durable message delivery' }),
        stream_name: z
          .string()
          .nullable()
          .meta({ description: 'JetStream stream name (required when use_jetstream is true)' })
          .exactOptional(),
        consumer_name: z
          .string()
          .nullable()
          .meta({ description: 'JetStream consumer name (required when use_jetstream is true)' })
          .exactOptional(),
        subjects: z
          .array(z.string())
          .meta({ description: 'Array of NATS subjects to subscribe to' }),
        script_path: z
          .string()
          .meta({
            description: 'Path to the script or flow to execute when a message is received',
          }),
        is_flow: z
          .boolean()
          .meta({
            description: 'True if script_path points to a flow, false if it points to a script',
          }),
        error_handler_path: z
          .string()
          .meta({
            description:
              'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
          })
          .exactOptional(),
        error_handler_args: ScriptArgsSchema.exactOptional(),
        retry: RetrySchema.exactOptional(),
        permissioned_as: z
          .string()
          .meta({
            description:
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
          })
          .exactOptional(),
        preserve_permissioned_as: z
          .boolean()
          .meta({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
          })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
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
    .input(z.object({ workspace: z.string(), path: z.string() })),
  getWWorkspaceNatsTriggersGetPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/nats_triggers/get/{path}',
      tags: ['nats_trigger'],
      summary: 'get nats trigger',
      successDescription: 'nats trigger deleted',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        get_draft: z.stringbool().exactOptional(),
      }),
    )
    .output(z.intersection(NatsTriggerSchema, UserDraftOverlaySchema)),
  getWWorkspaceNatsTriggersList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/nats_triggers/list',
      tags: ['nats_trigger'],
      summary: 'list nats triggers',
      successDescription: 'nats trigger list',
    })
    .input(
      z.object({
        workspace: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.stringbool().exactOptional(),
        path_start: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(NatsTriggerSchema)),
  getWWorkspaceNatsTriggersExistsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/nats_triggers/exists/{path}',
      tags: ['nats_trigger'],
      summary: 'does nats trigger exists',
      successDescription: 'nats trigger exists',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean()),
  postWWorkspaceNatsTriggersSetmodePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/nats_triggers/setmode/{path}',
      tags: ['nats_trigger'],
      summary: 'set enabled nats trigger',
      successDescription: 'nats trigger enabled set',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        mode: TriggerModeSchema,
        force: z
          .boolean()
          .meta({
            description:
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
          })
          .exactOptional(),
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
    .input(z.object({ workspace: z.string(), connection: z.object({}) })),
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
      z.object({
        workspace: z.string(),
        queue_url: z
          .string()
          .meta({ description: 'The full URL of the AWS SQS queue to poll for messages' }),
        aws_auth_resource_type: AwsAuthResourceTypeSchema,
        aws_resource_path: z
          .string()
          .meta({
            description: 'Path to the AWS resource containing credentials or OIDC configuration',
          }),
        message_attributes: z
          .array(z.string())
          .nullable()
          .meta({
            description: 'Array of SQS message attribute names to include with each message',
          })
          .exactOptional(),
        path: z
          .string()
          .meta({
            description:
              'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
          }),
        script_path: z
          .string()
          .meta({
            description: 'Path to the script or flow to execute when a message is received',
          }),
        is_flow: z
          .boolean()
          .meta({
            description: 'True if script_path points to a flow, false if it points to a script',
          }),
        mode: TriggerModeSchema.exactOptional(),
        error_handler_path: z
          .string()
          .meta({
            description:
              'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
          })
          .exactOptional(),
        error_handler_args: ScriptArgsSchema.exactOptional(),
        retry: RetrySchema.exactOptional(),
        permissioned_as: z
          .string()
          .meta({
            description:
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
          })
          .exactOptional(),
        preserve_permissioned_as: z
          .boolean()
          .meta({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
          })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        queue_url: z
          .string()
          .meta({ description: 'The full URL of the AWS SQS queue to poll for messages' }),
        aws_auth_resource_type: AwsAuthResourceTypeSchema,
        aws_resource_path: z
          .string()
          .meta({
            description: 'Path to the AWS resource containing credentials or OIDC configuration',
          }),
        message_attributes: z
          .array(z.string())
          .nullable()
          .meta({
            description: 'Array of SQS message attribute names to include with each message',
          })
          .exactOptional(),
        script_path: z
          .string()
          .meta({
            description: 'Path to the script or flow to execute when a message is received',
          }),
        is_flow: z
          .boolean()
          .meta({
            description: 'True if script_path points to a flow, false if it points to a script',
          }),
        mode: TriggerModeSchema.exactOptional(),
        error_handler_path: z
          .string()
          .meta({
            description:
              'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
          })
          .exactOptional(),
        error_handler_args: ScriptArgsSchema.exactOptional(),
        retry: RetrySchema.exactOptional(),
        permissioned_as: z
          .string()
          .meta({
            description:
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
          })
          .exactOptional(),
        preserve_permissioned_as: z
          .boolean()
          .meta({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
          })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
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
    .input(z.object({ workspace: z.string(), path: z.string() })),
  getWWorkspaceSqsTriggersGetPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/sqs_triggers/get/{path}',
      tags: ['sqs_trigger'],
      summary: 'get sqs trigger',
      successDescription: 'sqs trigger deleted',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        get_draft: z.stringbool().exactOptional(),
      }),
    )
    .output(z.intersection(SqsTriggerSchema, UserDraftOverlaySchema)),
  getWWorkspaceSqsTriggersList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/sqs_triggers/list',
      tags: ['sqs_trigger'],
      summary: 'list sqs triggers',
      successDescription: 'sqs trigger list',
    })
    .input(
      z.object({
        workspace: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.stringbool().exactOptional(),
        path_start: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(SqsTriggerSchema)),
  getWWorkspaceSqsTriggersExistsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/sqs_triggers/exists/{path}',
      tags: ['sqs_trigger'],
      summary: 'does sqs trigger exists',
      successDescription: 'sqs trigger exists',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean()),
  postWWorkspaceSqsTriggersSetmodePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/sqs_triggers/setmode/{path}',
      tags: ['sqs_trigger'],
      summary: 'set enabled sqs trigger',
      successDescription: 'sqs trigger enabled set',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        mode: TriggerModeSchema,
        force: z
          .boolean()
          .meta({
            description:
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
          })
          .exactOptional(),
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
    .input(z.object({ workspace: z.string(), connection: z.object({}) })),
  getWWorkspaceNativeTriggersIntegrationsList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/native_triggers/integrations/list',
      tags: ['workspace_integration'],
      summary: 'list available native trigger services',
      successDescription: 'native trigger services list',
    })
    .input(z.object({ workspace: z.string() }))
    .output(z.array(WorkspaceIntegrationsSchema)),
  getWWorkspaceNativeTriggersIntegrationsWorkspaceApps: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/native_triggers/integrations/workspace_apps',
      tags: ['workspace_integration'],
      summary: 'list the services this workspace has its own OAuth app for',
      successDescription: 'services with a workspace OAuth app',
    })
    .input(z.object({ workspace: z.string() }))
    .output(z.array(NativeServiceNameSchema)),
  getWWorkspaceNativeTriggersIntegrationsServiceNameRequiredScopes: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/native_triggers/integrations/{service_name}/required_scopes',
      tags: ['workspace_integration'],
      summary: "list the scopes the service's triggers need",
      successDescription: "scopes a connection made for the service's triggers requests",
    })
    .input(z.object({ workspace: z.string(), service_name: NativeServiceNameSchema }))
    .output(z.array(z.string())),
  getWWorkspaceNativeTriggersIntegrationsServiceNameExists: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/native_triggers/integrations/{service_name}/exists',
      tags: ['workspace_integration'],
      summary: 'check if integrations for a particular service exists',
      successDescription: 'integration exists',
    })
    .input(z.object({ workspace: z.string(), service_name: NativeServiceNameSchema }))
    .output(z.boolean()),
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
      z.object({
        workspace: z.string(),
        service_name: NativeServiceNameSchema,
        client_id: z.string().meta({ description: 'The OAuth client ID for the workspace' }),
        client_secret: z
          .string()
          .meta({ description: 'The OAuth client secret for the workspace' }),
        base_url: z.url().meta({ description: 'The base URL of the workspace' }),
        redirect_uri: z
          .url()
          .meta({
            description:
              'The redirect URI registered on the OAuth app. Absent for an app saved before it was stored, which uses the workspace settings page.',
          })
          .exactOptional(),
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
      z.object({
        workspace: z.string(),
        service_name: NativeServiceNameSchema,
        scopes: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.string()),
  getWWorkspaceNativeTriggersIntegrationsServiceNameInstanceSharingAvailable: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/native_triggers/integrations/{service_name}/instance_sharing_available',
      tags: ['workspace_integration'],
      summary: 'check if instance-level credential sharing is available for a service',
      successDescription: 'whether instance sharing is available',
    })
    .input(z.object({ workspace: z.string(), service_name: NativeServiceNameSchema }))
    .output(z.boolean()),
  getWWorkspaceNativeTriggersIntegrationsServiceNameConnections: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/native_triggers/integrations/{service_name}/connections',
      tags: ['workspace_integration'],
      summary: 'list the native trigger connections of a service the caller can use',
      successDescription: 'connections',
    })
    .input(z.object({ workspace: z.string(), service_name: NativeServiceNameSchema }))
    .output(z.array(NativeTriggerConnectionSchema)),
  deleteWWorkspaceNativeTriggersIntegrationsServiceNameConnectionsDelete: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/native_triggers/integrations/{service_name}/connections/delete',
      tags: ['workspace_integration'],
      summary: 'disconnect a native trigger connection and delete the triggers using it',
      successDescription: 'connection deleted',
    })
    .input(
      z.object({ workspace: z.string(), service_name: NativeServiceNameSchema, path: z.string() }),
    )
    .output(z.string()),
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
      z.object({
        workspace: z.string(),
        service_name: NativeServiceNameSchema,
        path: z
          .string()
          .nullable()
          .meta({ description: 'The connection to share, or null to stop sharing' })
          .exactOptional(),
      }),
    )
    .output(z.string()),
  deleteWWorkspaceNativeTriggersIntegrationsServiceNameDelete: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/native_triggers/integrations/{service_name}/delete',
      tags: ['workspace_integration'],
      summary: 'delete native trigger service',
      successDescription: 'native trigger service deleted',
    })
    .input(z.object({ workspace: z.string(), service_name: NativeServiceNameSchema })),
  postWWorkspaceNativeTriggersIntegrationsServiceNameCallback: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/native_triggers/integrations/{service_name}/callback',
      tags: ['workspace_integration'],
      summary: 'exchange the code of a connect made with the workspace OAuth app',
      successDescription: 'the token, to save like any connected resource',
    })
    .input(
      z.object({
        workspace: z.string(),
        service_name: NativeServiceNameSchema,
        code: z.string(),
        state: z.string(),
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
      z.object({
        workspace: z.string(),
        service_name: NativeServiceNameSchema,
        script_path: z
          .string()
          .meta({ description: 'The path to the script or flow that will be triggered' }),
        is_flow: z
          .boolean()
          .meta({ description: 'Whether the trigger targets a flow (true) or a script (false)' }),
        service_config: z
          .any()
          .meta({ description: 'Service-specific configuration (e.g., event types, filters)' }),
        summary: z
          .string()
          .nullable()
          .meta({ description: 'Short summary to be displayed when listed' })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({
            description:
              "Whether the trigger starts a job when it fires. Honoured on create only, so a trigger can be registered already paused; an update ignores it and setenabled is the only way to change an existing trigger's state. Defaults to true.",
          })
          .exactOptional(),
        connection_path: z
          .string()
          .nullable()
          .meta({
            description:
              "Path of the connection the trigger acts through. Honoured on create only; an update keeps the trigger's connection. When omitted on create, the caller's only usable connection for the service is used.",
          })
          .exactOptional(),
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
      z.object({
        workspace: z.string(),
        service_name: NativeServiceNameSchema,
        external_id: z.string(),
        script_path: z
          .string()
          .meta({ description: 'The path to the script or flow that will be triggered' }),
        is_flow: z
          .boolean()
          .meta({ description: 'Whether the trigger targets a flow (true) or a script (false)' }),
        service_config: z
          .any()
          .meta({ description: 'Service-specific configuration (e.g., event types, filters)' }),
        summary: z
          .string()
          .nullable()
          .meta({ description: 'Short summary to be displayed when listed' })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({
            description:
              "Whether the trigger starts a job when it fires. Honoured on create only, so a trigger can be registered already paused; an update ignores it and setenabled is the only way to change an existing trigger's state. Defaults to true.",
          })
          .exactOptional(),
        connection_path: z
          .string()
          .nullable()
          .meta({
            description:
              "Path of the connection the trigger acts through. Honoured on create only; an update keeps the trigger's connection. When omitted on create, the caller's only usable connection for the service is used.",
          })
          .exactOptional(),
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
      z.object({
        workspace: z.string(),
        service_name: NativeServiceNameSchema,
        external_id: z.string(),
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
      z.object({
        workspace: z.string(),
        service_name: NativeServiceNameSchema,
        external_id: z.string(),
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
      z.object({
        workspace: z.string(),
        service_name: NativeServiceNameSchema,
        external_id: z.string(),
        enabled: z.boolean(),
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
      z.object({
        workspace: z.string(),
        service_name: NativeServiceNameSchema,
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.stringbool().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(NativeTriggerSchema)),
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
      z.object({
        workspace: z.string(),
        service_name: NativeServiceNameSchema,
        external_id: z.string(),
      }),
    )
    .output(z.boolean()),
  postWWorkspaceNativeTriggersServiceNameSync: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/native_triggers/{service_name}/sync',
      tags: ['native_trigger'],
      summary: 'sync native triggers with external service',
      successDescription: 'sync completed successfully',
    })
    .input(z.object({ workspace: z.string(), service_name: NativeServiceNameSchema })),
  getWWorkspaceNativeTriggersNextcloudEvents: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/native_triggers/nextcloud/events',
      tags: ['native_trigger'],
      summary: 'list available NextCloud events',
      successDescription: 'list of available NextCloud events',
    })
    .input(z.object({ workspace: z.string(), connection_path: z.string().exactOptional() }))
    .output(z.array(NextCloudEventTypeSchema)),
  getWWorkspaceNativeTriggersGoogleCalendars: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/native_triggers/google/calendars',
      tags: ['native_trigger'],
      summary: 'list Google Calendars for the authenticated user',
      successDescription: 'list of Google Calendars',
    })
    .input(z.object({ workspace: z.string(), connection_path: z.string().exactOptional() }))
    .output(z.array(GoogleCalendarEntrySchema)),
  getWWorkspaceNativeTriggersGoogleDriveFiles: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/native_triggers/google/drive/files',
      tags: ['native_trigger'],
      summary: 'list or search Google Drive files',
      successDescription: 'list of Google Drive files',
    })
    .input(
      z.object({
        workspace: z.string(),
        connection_path: z.string().exactOptional(),
        q: z.string().exactOptional(),
        parent_id: z.string().exactOptional(),
        page_token: z.string().exactOptional(),
        shared_with_me: z.stringbool().default(false).exactOptional(),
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
    .input(z.object({ workspace: z.string(), connection_path: z.string().exactOptional() }))
    .output(z.array(SharedDriveEntrySchema)),
  getWWorkspaceNativeTriggersGithubRepos: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/native_triggers/github/repos',
      tags: ['native_trigger'],
      summary: 'list GitHub repositories accessible to the user',
      successDescription: 'list of GitHub repositories',
    })
    .input(z.object({ workspace: z.string(), connection_path: z.string().exactOptional() }))
    .output(z.array(GithubRepoEntrySchema)),
  postNativeTriggersServiceNameWWorkspaceIdWebhookInternalId: oc
    .route({
      method: 'POST',
      path: '/native_triggers/{service_name}/w/{workspace_id}/webhook/{internal_id}',
      tags: ['native_trigger'],
      summary: 'receive webhook from external native trigger service',
      successDescription: 'webhook received successfully',
    })
    .input(
      z.object({
        service_name: NativeServiceNameSchema,
        workspace_id: z.string(),
        internal_id: z.coerce.bigint().pipe(z.int64()),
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
      z.object({
        workspace: z.string(),
        mqtt_resource_path: z
          .string()
          .meta({
            description: 'Path to the MQTT resource containing broker connection configuration',
          }),
        subscribe_topics: z
          .array(MqttSubscribeTopicSchema)
          .meta({
            description: 'Array of MQTT topics to subscribe to, each with topic name and QoS level',
          }),
        client_id: z
          .string()
          .nullable()
          .meta({ description: 'MQTT client ID for this connection' })
          .exactOptional(),
        v3_config: MqttV3ConfigSchema.exactOptional(),
        v5_config: MqttV5ConfigSchema.exactOptional(),
        client_version: MqttClientVersionSchema.exactOptional(),
        path: z
          .string()
          .meta({
            description:
              'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
          }),
        script_path: z
          .string()
          .meta({
            description: 'Path to the script or flow to execute when a message is received',
          }),
        is_flow: z
          .boolean()
          .meta({
            description: 'True if script_path points to a flow, false if it points to a script',
          }),
        mode: TriggerModeSchema.exactOptional(),
        error_handler_path: z
          .string()
          .meta({
            description:
              'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
          })
          .exactOptional(),
        error_handler_args: ScriptArgsSchema.exactOptional(),
        retry: RetrySchema.exactOptional(),
        permissioned_as: z
          .string()
          .meta({
            description:
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
          })
          .exactOptional(),
        preserve_permissioned_as: z
          .boolean()
          .meta({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
          })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        mqtt_resource_path: z
          .string()
          .meta({
            description: 'Path to the MQTT resource containing broker connection configuration',
          }),
        subscribe_topics: z
          .array(MqttSubscribeTopicSchema)
          .meta({
            description: 'Array of MQTT topics to subscribe to, each with topic name and QoS level',
          }),
        client_id: z
          .string()
          .nullable()
          .meta({ description: 'MQTT client ID for this connection' })
          .exactOptional(),
        v3_config: MqttV3ConfigSchema.exactOptional(),
        v5_config: MqttV5ConfigSchema.exactOptional(),
        client_version: MqttClientVersionSchema.exactOptional(),
        script_path: z
          .string()
          .meta({
            description: 'Path to the script or flow to execute when a message is received',
          }),
        is_flow: z
          .boolean()
          .meta({
            description: 'True if script_path points to a flow, false if it points to a script',
          }),
        mode: TriggerModeSchema.exactOptional(),
        error_handler_path: z
          .string()
          .meta({
            description:
              'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
          })
          .exactOptional(),
        error_handler_args: ScriptArgsSchema.exactOptional(),
        retry: RetrySchema.exactOptional(),
        permissioned_as: z
          .string()
          .meta({
            description:
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
          })
          .exactOptional(),
        preserve_permissioned_as: z
          .boolean()
          .meta({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
          })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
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
    .input(z.object({ workspace: z.string(), path: z.string() })),
  getWWorkspaceMqttTriggersGetPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/mqtt_triggers/get/{path}',
      tags: ['mqtt_trigger'],
      summary: 'get mqtt trigger',
      successDescription: 'mqtt trigger deleted',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        get_draft: z.stringbool().exactOptional(),
      }),
    )
    .output(z.intersection(MqttTriggerSchema, UserDraftOverlaySchema)),
  getWWorkspaceMqttTriggersList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/mqtt_triggers/list',
      tags: ['mqtt_trigger'],
      summary: 'list mqtt triggers',
      successDescription: 'mqtt trigger list',
    })
    .input(
      z.object({
        workspace: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.stringbool().exactOptional(),
        path_start: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(MqttTriggerSchema)),
  getWWorkspaceMqttTriggersExistsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/mqtt_triggers/exists/{path}',
      tags: ['mqtt_trigger'],
      summary: 'does mqtt trigger exists',
      successDescription: 'mqtt trigger exists',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean()),
  postWWorkspaceMqttTriggersSetmodePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/mqtt_triggers/setmode/{path}',
      tags: ['mqtt_trigger'],
      summary: 'set enabled mqtt trigger',
      successDescription: 'mqtt trigger enabled set',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        mode: TriggerModeSchema,
        force: z
          .boolean()
          .meta({
            description:
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
          })
          .exactOptional(),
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
    .input(z.object({ workspace: z.string(), connection: z.object({}) })),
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
      z.object({
        workspace: z.string(),
        amqp_resource_path: z
          .string()
          .meta({
            description: 'Path to the AMQP resource containing broker connection configuration',
          }),
        queue_name: z.string().meta({ description: 'Name of the queue to consume messages from' }),
        exchange: AmqpExchangeSchema.exactOptional(),
        options: AmqpOptionsSchema.exactOptional(),
        path: z
          .string()
          .meta({
            description:
              'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`.',
          }),
        script_path: z
          .string()
          .meta({
            description: 'Path to the script or flow to execute when a message is received',
          }),
        is_flow: z
          .boolean()
          .meta({
            description: 'True if script_path points to a flow, false if it points to a script',
          }),
        mode: TriggerModeSchema.exactOptional(),
        error_handler_path: z
          .string()
          .meta({
            description:
              'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
          })
          .exactOptional(),
        error_handler_args: ScriptArgsSchema.exactOptional(),
        retry: RetrySchema.exactOptional(),
        permissioned_as: z
          .string()
          .meta({
            description:
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
          })
          .exactOptional(),
        preserve_permissioned_as: z
          .boolean()
          .meta({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
          })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        amqp_resource_path: z
          .string()
          .meta({
            description: 'Path to the AMQP resource containing broker connection configuration',
          }),
        queue_name: z.string().meta({ description: 'Name of the queue to consume messages from' }),
        exchange: AmqpExchangeSchema.exactOptional(),
        options: AmqpOptionsSchema.exactOptional(),
        script_path: z
          .string()
          .meta({
            description: 'Path to the script or flow to execute when a message is received',
          }),
        is_flow: z
          .boolean()
          .meta({
            description: 'True if script_path points to a flow, false if it points to a script',
          }),
        mode: TriggerModeSchema.exactOptional(),
        error_handler_path: z
          .string()
          .meta({
            description:
              'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
          })
          .exactOptional(),
        error_handler_args: ScriptArgsSchema.exactOptional(),
        retry: RetrySchema.exactOptional(),
        permissioned_as: z
          .string()
          .meta({
            description:
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
          })
          .exactOptional(),
        preserve_permissioned_as: z
          .boolean()
          .meta({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
          })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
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
    .input(z.object({ workspace: z.string(), path: z.string() })),
  getWWorkspaceAmqpTriggersGetPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/amqp_triggers/get/{path}',
      tags: ['amqp_trigger'],
      summary: 'get amqp trigger',
      successDescription: 'amqp trigger retrieved',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        get_draft: z.stringbool().exactOptional(),
      }),
    )
    .output(z.intersection(AmqpTriggerSchema, UserDraftOverlaySchema)),
  getWWorkspaceAmqpTriggersList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/amqp_triggers/list',
      tags: ['amqp_trigger'],
      summary: 'list amqp triggers',
      successDescription: 'amqp trigger list',
    })
    .input(
      z.object({
        workspace: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.stringbool().exactOptional(),
        path_start: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(AmqpTriggerSchema)),
  getWWorkspaceAmqpTriggersExistsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/amqp_triggers/exists/{path}',
      tags: ['amqp_trigger'],
      summary: 'does amqp trigger exists',
      successDescription: 'amqp trigger exists',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean()),
  postWWorkspaceAmqpTriggersSetmodePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/amqp_triggers/setmode/{path}',
      tags: ['amqp_trigger'],
      summary: 'set enabled amqp trigger',
      successDescription: 'amqp trigger enabled set',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        mode: TriggerModeSchema,
        force: z
          .boolean()
          .meta({
            description:
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
          })
          .exactOptional(),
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
      z.object({
        workspace: z.string(),
        amqp_resource_path: z
          .string()
          .meta({
            description: 'Path to the AMQP resource containing broker connection configuration',
          }),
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
      z.object({
        workspace: z.string(),
        gcp_resource_path: z
          .string()
          .meta({
            description:
              "Path to the GCP resource containing service account credentials for authentication. Omit to authenticate with the instance's application default credentials, which only workspace admins may select.",
          })
          .exactOptional(),
        project_id: z
          .string()
          .meta({
            description:
              'GCP project the client operates in. Defaults to the project of the credentials. Topics and subscriptions given as fully qualified names are reached whatever it is.',
          })
          .exactOptional(),
        subscription_mode: SubscriptionModeSchema,
        topic_id: z
          .string()
          .meta({
            description:
              'Google Cloud Pub/Sub topic ID to subscribe to. Accepts a bare ID or a fully qualified name (projects/<project>/topics/<id>).',
          }),
        subscription_id: z
          .string()
          .meta({
            description:
              'Google Cloud Pub/Sub subscription ID. Accepts a bare ID or a fully qualified name (projects/<project>/subscriptions/<id>).',
          })
          .exactOptional(),
        base_endpoint: z
          .string()
          .meta({ description: 'Base URL for push delivery endpoint.' })
          .exactOptional(),
        delivery_type: DeliveryTypeSchema.exactOptional(),
        delivery_config: PushConfigSchema.exactOptional(),
        path: z
          .string()
          .meta({
            description:
              'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
          }),
        script_path: z
          .string()
          .meta({
            description: 'Path to the script or flow to execute when a message is received.',
          }),
        is_flow: z
          .boolean()
          .meta({
            description: 'True if script_path points to a flow, false if it points to a script.',
          }),
        mode: TriggerModeSchema.exactOptional(),
        auto_acknowledge_msg: z
          .boolean()
          .meta({ description: 'If true, automatically acknowledge messages after processing.' })
          .exactOptional(),
        ack_deadline: z
          .int32()
          .min(10)
          .max(600)
          .meta({
            description:
              "Time in seconds within which the message must be acknowledged. If not provided, defaults to the subscription's acknowledgment deadline (600 seconds).",
          })
          .exactOptional(),
        error_handler_path: z
          .string()
          .meta({ description: 'Path to a script or flow to run when the triggered job fails.' })
          .exactOptional(),
        error_handler_args: ScriptArgsSchema.exactOptional(),
        retry: RetrySchema.exactOptional(),
        permissioned_as: z
          .string()
          .meta({
            description:
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
          })
          .exactOptional(),
        preserve_permissioned_as: z
          .boolean()
          .meta({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
          })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        gcp_resource_path: z
          .string()
          .meta({
            description:
              "Path to the GCP resource containing service account credentials for authentication. Omit to authenticate with the instance's application default credentials, which only workspace admins may select.",
          })
          .exactOptional(),
        project_id: z
          .string()
          .meta({
            description:
              'GCP project the client operates in. Defaults to the project of the credentials. Topics and subscriptions given as fully qualified names are reached whatever it is.',
          })
          .exactOptional(),
        subscription_mode: SubscriptionModeSchema,
        topic_id: z
          .string()
          .meta({
            description:
              'Google Cloud Pub/Sub topic ID to subscribe to. Accepts a bare ID or a fully qualified name (projects/<project>/topics/<id>).',
          }),
        subscription_id: z
          .string()
          .meta({
            description:
              'Google Cloud Pub/Sub subscription ID. Accepts a bare ID or a fully qualified name (projects/<project>/subscriptions/<id>).',
          })
          .exactOptional(),
        base_endpoint: z
          .string()
          .meta({ description: 'Base URL for push delivery endpoint.' })
          .exactOptional(),
        delivery_type: DeliveryTypeSchema.exactOptional(),
        delivery_config: PushConfigSchema.exactOptional(),
        script_path: z
          .string()
          .meta({
            description: 'Path to the script or flow to execute when a message is received.',
          }),
        is_flow: z
          .boolean()
          .meta({
            description: 'True if script_path points to a flow, false if it points to a script.',
          }),
        mode: TriggerModeSchema.exactOptional(),
        auto_acknowledge_msg: z
          .boolean()
          .meta({ description: 'If true, automatically acknowledge messages after processing.' })
          .exactOptional(),
        ack_deadline: z
          .int32()
          .min(10)
          .max(600)
          .meta({
            description:
              "Time in seconds within which the message must be acknowledged. If not provided, defaults to the subscription's acknowledgment deadline (600 seconds).",
          })
          .exactOptional(),
        error_handler_path: z
          .string()
          .meta({ description: 'Path to a script or flow to run when the triggered job fails.' })
          .exactOptional(),
        error_handler_args: ScriptArgsSchema.exactOptional(),
        retry: RetrySchema.exactOptional(),
        permissioned_as: z
          .string()
          .meta({
            description:
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
          })
          .exactOptional(),
        preserve_permissioned_as: z
          .boolean()
          .meta({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
          })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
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
    .input(z.object({ workspace: z.string(), path: z.string() })),
  getWWorkspaceGcpTriggersGetPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/gcp_triggers/get/{path}',
      tags: ['gcp_trigger'],
      summary: 'get gcp trigger',
      successDescription: 'gcp trigger deleted',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        get_draft: z.stringbool().exactOptional(),
      }),
    )
    .output(z.intersection(GcpTriggerSchema, UserDraftOverlaySchema)),
  getWWorkspaceGcpTriggersList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/gcp_triggers/list',
      tags: ['gcp_trigger'],
      summary: 'list gcp triggers',
      successDescription: 'gcp trigger list',
    })
    .input(
      z.object({
        workspace: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.stringbool().exactOptional(),
        path_start: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(GcpTriggerSchema)),
  getWWorkspaceGcpTriggersExistsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/gcp_triggers/exists/{path}',
      tags: ['gcp_trigger'],
      summary: 'does gcp trigger exists',
      successDescription: 'gcp trigger exists',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean()),
  postWWorkspaceGcpTriggersSetmodePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/gcp_triggers/setmode/{path}',
      tags: ['gcp_trigger'],
      summary: 'set enabled gcp trigger',
      successDescription: 'gcp trigger enabled set',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        mode: TriggerModeSchema,
        force: z
          .boolean()
          .meta({
            description:
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
          })
          .exactOptional(),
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
    .input(z.object({ workspace: z.string(), connection: z.object({}) })),
  deleteWWorkspaceGcpTriggersSubscriptionsDeletePath: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/gcp_triggers/subscriptions/delete/{path}',
      tags: ['gcp_trigger'],
      summary: 'delete gcp trigger',
      successDescription: 'gcp trigger deleted',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        subscription_id: z.string(),
        project_id: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        subscription_id: z.string(),
        project_id: z.string().exactOptional(),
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
      z.object({ workspace: z.string(), path: z.string(), project_id: z.string().exactOptional() }),
    )
    .output(z.array(z.string())),
  getWWorkspaceGcpTriggersTopicsList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/gcp_triggers/topics/list',
      tags: ['gcp_trigger'],
      summary: "list all topics reachable with the instance's application default credentials",
      successDescription: 'get all google topics',
    })
    .input(z.object({ workspace: z.string(), project_id: z.string().exactOptional() }))
    .output(z.array(z.string())),
  postWWorkspaceGcpTriggersSubscriptionsListPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/gcp_triggers/subscriptions/list/{path}',
      tags: ['gcp_trigger'],
      summary: 'list all subscription of a give topic from google cloud service',
      successDescription: 'get all google topic subscriptions name',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        topic_id: z.string(),
        project_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.string())),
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
      z.object({
        workspace: z.string(),
        topic_id: z.string(),
        project_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.string())),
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
      z.object({
        workspace: z.string(),
        azure_resource_path: z.string(),
        azure_mode: AzureModeSchema,
        scope_resource_id: z.string(),
        topic_name: z.string().nullable().exactOptional(),
        subscription_name: z.string(),
        base_endpoint: z
          .string()
          .meta({ description: 'Base URL for push delivery endpoints (push modes only).' })
          .exactOptional(),
        event_type_filters: z.array(z.string()).exactOptional(),
        path: z
          .string()
          .meta({
            description:
              'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
          }),
        script_path: z.string(),
        is_flow: z.boolean(),
        mode: TriggerModeSchema.exactOptional(),
        error_handler_path: z.string().exactOptional(),
        error_handler_args: ScriptArgsSchema.exactOptional(),
        retry: RetrySchema.exactOptional(),
        permissioned_as: z.string().exactOptional(),
        preserve_permissioned_as: z.boolean().exactOptional(),
        labels: z.array(z.string()).exactOptional(),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        azure_resource_path: z.string(),
        azure_mode: AzureModeSchema,
        scope_resource_id: z.string(),
        topic_name: z.string().nullable().exactOptional(),
        subscription_name: z.string(),
        base_endpoint: z
          .string()
          .meta({ description: 'Base URL for push delivery endpoints (push modes only).' })
          .exactOptional(),
        event_type_filters: z.array(z.string()).exactOptional(),
        script_path: z.string(),
        is_flow: z.boolean(),
        mode: TriggerModeSchema.exactOptional(),
        error_handler_path: z.string().exactOptional(),
        error_handler_args: ScriptArgsSchema.exactOptional(),
        retry: RetrySchema.exactOptional(),
        permissioned_as: z.string().exactOptional(),
        preserve_permissioned_as: z.boolean().exactOptional(),
        labels: z.array(z.string()).exactOptional(),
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
    .input(z.object({ workspace: z.string(), path: z.string() })),
  getWWorkspaceAzureTriggersGetPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/azure_triggers/get/{path}',
      tags: ['azure_trigger'],
      summary: 'get an Azure Event Grid trigger',
      successDescription: 'azure trigger',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        get_draft: z.stringbool().exactOptional(),
      }),
    )
    .output(z.intersection(AzureTriggerSchema, UserDraftOverlaySchema)),
  getWWorkspaceAzureTriggersList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/azure_triggers/list',
      tags: ['azure_trigger'],
      summary: 'list azure triggers',
      successDescription: 'azure trigger list',
    })
    .input(
      z.object({
        workspace: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.stringbool().exactOptional(),
        path_start: z.string().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(AzureTriggerSchema)),
  getWWorkspaceAzureTriggersExistsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/azure_triggers/exists/{path}',
      tags: ['azure_trigger'],
      summary: 'check whether an azure trigger exists',
      successDescription: 'true/false',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean()),
  postWWorkspaceAzureTriggersSetmodePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/azure_triggers/setmode/{path}',
      tags: ['azure_trigger'],
      summary: 'set azure trigger mode',
      successDescription: 'trigger mode updated',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        mode: TriggerModeSchema,
        force: z
          .boolean()
          .meta({
            description:
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
          })
          .exactOptional(),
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
    .input(z.object({ workspace: z.string(), azure_resource_path: z.string() })),
  postWWorkspaceAzureTriggersNamespacesTopicsListPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/azure_triggers/namespaces/topics/list/{path}',
      tags: ['azure_trigger'],
      summary: 'list topics under an Event Grid Namespace',
      successDescription: 'topic list',
    })
    .input(z.object({ workspace: z.string(), path: z.string(), scope_resource_id: z.string() }))
    .output(z.array(z.object({}))),
  postWWorkspaceAzureTriggersNamespacesSubscriptionsListPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/azure_triggers/namespaces/subscriptions/list/{path}',
      tags: ['azure_trigger'],
      summary: 'list subscriptions under a Namespace topic',
      successDescription: 'subscription list',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        scope_resource_id: z.string(),
        topic_name: z.string(),
      }),
    )
    .output(z.array(z.object({}))),
  deleteWWorkspaceAzureTriggersSubscriptionsDeletePath: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/azure_triggers/subscriptions/delete/{path}',
      tags: ['azure_trigger'],
      summary: 'delete an Event Grid subscription on Azure',
      successDescription: 'subscription deleted',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        azure_mode: AzureModeSchema,
        scope_resource_id: z.string(),
        topic_name: z.string().nullable().exactOptional(),
        subscription_name: z.string(),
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
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.array(AzureArmResourceSchema)),
  postWWorkspaceAzureTriggersBasicTopicsListPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/azure_triggers/basic/topics/list/{path}',
      tags: ['azure_trigger'],
      summary: 'list Basic Event Grid topics + system topics the service principal can access',
      successDescription: 'topic list',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.array(AzureArmResourceSchema)),
  getWWorkspacePostgresTriggersPostgresVersionPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/postgres_triggers/postgres/version/{path}',
      tags: ['postgres_trigger'],
      summary: 'get postgres version',
      successDescription: 'postgres version',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.string()),
  getWWorkspacePostgresTriggersIsValidPostgresConfigurationPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/postgres_triggers/is_valid_postgres_configuration/{path}',
      tags: ['postgres_trigger'],
      summary: 'check if postgres configuration is set to logical',
      successDescription: 'boolean that indicates if postgres is set to logical level or not',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean()),
  postWWorkspacePostgresTriggersCreateTemplateScript: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/postgres_triggers/create_template_script',
      tags: ['postgres_trigger'],
      summary: 'create template script',
      successDescription: 'custom id to retrieve template script',
    })
    .input(
      z.object({
        workspace: z.string(),
        postgres_resource_path: z.string(),
        relations: z.array(RelationsSchema),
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
    .input(z.object({ workspace: z.string(), id: z.string() })),
  getWWorkspacePostgresTriggersSlotListPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/postgres_triggers/slot/list/{path}',
      tags: ['postgres_trigger'],
      summary: 'list postgres replication slot',
      successDescription: 'list postgres slot',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.array(SlotListSchema)),
  postWWorkspacePostgresTriggersSlotCreatePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/postgres_triggers/slot/create/{path}',
      tags: ['postgres_trigger'],
      summary: 'create replication slot for postgres',
      successStatus: 201,
      successDescription: 'slot created',
    })
    .input(z.object({ workspace: z.string(), path: z.string(), name: z.string().exactOptional() })),
  deleteWWorkspacePostgresTriggersSlotDeletePath: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/postgres_triggers/slot/delete/{path}',
      tags: ['postgres_trigger'],
      summary: 'delete postgres replication slot',
      successDescription: 'postgres replication slot deleted',
    })
    .input(z.object({ workspace: z.string(), path: z.string(), name: z.string().exactOptional() })),
  getWWorkspacePostgresTriggersPublicationListPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/postgres_triggers/publication/list/{path}',
      tags: ['postgres_trigger'],
      summary: 'list postgres publication',
      successDescription: 'database publication list',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.array(z.string())),
  getWWorkspacePostgresTriggersPublicationGetPublicationPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/postgres_triggers/publication/get/{publication}/{path}',
      tags: ['postgres_trigger'],
      summary: 'get postgres publication',
      successDescription: 'postgres publication get',
    })
    .input(z.object({ workspace: z.string(), path: z.string(), publication: z.string() }))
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        publication: z.string(),
        table_to_track: z.array(RelationsSchema).exactOptional(),
        transaction_to_track: z.array(z.string()),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        publication: z.string(),
        table_to_track: z.array(RelationsSchema).exactOptional(),
        transaction_to_track: z.array(z.string()),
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
    .input(z.object({ workspace: z.string(), path: z.string(), publication: z.string() })),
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
      z.object({
        workspace: z.string(),
        replication_slot_name: z
          .string()
          .meta({ description: 'Name of the PostgreSQL logical replication slot to use' })
          .exactOptional(),
        publication_name: z
          .string()
          .meta({
            description:
              'Name of the PostgreSQL publication to subscribe to for change data capture',
          })
          .exactOptional(),
        path: z
          .string()
          .meta({
            description:
              'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
          }),
        script_path: z
          .string()
          .meta({
            description: 'Path to the script or flow to execute when database changes are detected',
          }),
        is_flow: z
          .boolean()
          .meta({
            description: 'True if script_path points to a flow, false if it points to a script',
          }),
        mode: TriggerModeSchema.exactOptional(),
        postgres_resource_path: z
          .string()
          .meta({
            description: 'Path to the PostgreSQL resource containing connection configuration',
          }),
        publication: PublicationDataSchema.exactOptional(),
        error_handler_path: z
          .string()
          .meta({
            description:
              'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
          })
          .exactOptional(),
        error_handler_args: ScriptArgsSchema.exactOptional(),
        retry: RetrySchema.exactOptional(),
        permissioned_as: z
          .string()
          .meta({
            description:
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
          })
          .exactOptional(),
        preserve_permissioned_as: z
          .boolean()
          .meta({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
          })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        replication_slot_name: z
          .string()
          .meta({ description: 'Name of the PostgreSQL logical replication slot to use' }),
        publication_name: z
          .string()
          .meta({
            description:
              'Name of the PostgreSQL publication to subscribe to for change data capture',
          }),
        script_path: z
          .string()
          .meta({
            description: 'Path to the script or flow to execute when database changes are detected',
          }),
        is_flow: z
          .boolean()
          .meta({
            description: 'True if script_path points to a flow, false if it points to a script',
          }),
        mode: TriggerModeSchema.exactOptional(),
        postgres_resource_path: z
          .string()
          .meta({
            description: 'Path to the PostgreSQL resource containing connection configuration',
          }),
        publication: PublicationDataSchema.exactOptional(),
        error_handler_path: z
          .string()
          .meta({
            description:
              'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
          })
          .exactOptional(),
        error_handler_args: ScriptArgsSchema.exactOptional(),
        retry: RetrySchema.exactOptional(),
        permissioned_as: z
          .string()
          .meta({
            description:
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
          })
          .exactOptional(),
        preserve_permissioned_as: z
          .boolean()
          .meta({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
          })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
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
    .input(z.object({ workspace: z.string(), path: z.string() })),
  getWWorkspacePostgresTriggersGetPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/postgres_triggers/get/{path}',
      tags: ['postgres_trigger'],
      summary: 'get postgres trigger',
      successDescription: 'get postgres trigger',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        get_draft: z.stringbool().exactOptional(),
      }),
    )
    .output(z.intersection(PostgresTriggerSchema, UserDraftOverlaySchema)),
  getWWorkspacePostgresTriggersList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/postgres_triggers/list',
      tags: ['postgres_trigger'],
      summary: 'list postgres triggers',
      successDescription: 'postgres trigger list',
    })
    .input(
      z.object({
        workspace: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.stringbool().exactOptional(),
        path_start: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(PostgresTriggerSchema)),
  getWWorkspacePostgresTriggersExistsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/postgres_triggers/exists/{path}',
      tags: ['postgres_trigger'],
      summary: 'does postgres trigger exists',
      successDescription: 'postgres trigger exists',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean()),
  postWWorkspacePostgresTriggersSetmodePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/postgres_triggers/setmode/{path}',
      tags: ['postgres_trigger'],
      summary: 'set enabled postgres trigger',
      successDescription: 'postgres trigger enabled set',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        mode: TriggerModeSchema,
        force: z
          .boolean()
          .meta({
            description:
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
          })
          .exactOptional(),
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
    .input(z.object({ workspace: z.string(), database: z.string() })),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        script_path: z.string(),
        local_part: z.string(),
        workspaced_local_part: z.boolean().exactOptional(),
        is_flow: z.boolean(),
        error_handler_path: z.string().exactOptional(),
        error_handler_args: ScriptArgsSchema.exactOptional(),
        retry: RetrySchema.exactOptional(),
        mode: TriggerModeSchema.exactOptional(),
        permissioned_as: z
          .string()
          .meta({
            description:
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
          })
          .exactOptional(),
        preserve_permissioned_as: z
          .boolean()
          .meta({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
          })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        script_path: z.string(),
        local_part: z.string().exactOptional(),
        workspaced_local_part: z.boolean().exactOptional(),
        is_flow: z.boolean(),
        error_handler_path: z.string().exactOptional(),
        error_handler_args: ScriptArgsSchema.exactOptional(),
        retry: RetrySchema.exactOptional(),
        permissioned_as: z
          .string()
          .meta({
            description:
              'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
          })
          .exactOptional(),
        preserve_permissioned_as: z
          .boolean()
          .meta({
            description:
              "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
          })
          .exactOptional(),
        labels: z.array(z.string()).exactOptional(),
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
    .input(z.object({ workspace: z.string(), path: z.string() })),
  getWWorkspaceEmailTriggersGetPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/email_triggers/get/{path}',
      tags: ['email_trigger'],
      summary: 'get email trigger',
      successDescription: 'email trigger retrieved',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        get_draft: z.stringbool().exactOptional(),
      }),
    )
    .output(z.intersection(EmailTriggerSchema, UserDraftOverlaySchema)),
  getWWorkspaceEmailTriggersList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/email_triggers/list',
      tags: ['email_trigger'],
      summary: 'list email triggers',
      successDescription: 'email trigger list',
    })
    .input(
      z.object({
        workspace: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.stringbool().exactOptional(),
        path_start: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(EmailTriggerSchema)),
  getWWorkspaceEmailTriggersExistsPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/email_triggers/exists/{path}',
      tags: ['email_trigger'],
      summary: 'does email trigger exists',
      successDescription: 'email trigger exists',
    })
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean()),
  postWWorkspaceEmailTriggersLocalPartExists: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/email_triggers/local_part_exists',
      tags: ['email_trigger'],
      summary: 'does email local part exists',
      successDescription: 'email local part exists',
    })
    .input(
      z.object({
        workspace: z.string(),
        local_part: z.string(),
        workspaced_local_part: z.boolean().exactOptional(),
        trigger_path: z.string().exactOptional(),
      }),
    )
    .output(z.boolean()),
  postWWorkspaceEmailTriggersSetmodePath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/email_triggers/setmode/{path}',
      tags: ['email_trigger'],
      summary: 'enable/disable email trigger',
      successDescription: 'email trigger enable/disable',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        mode: TriggerModeSchema,
        force: z
          .boolean()
          .meta({
            description:
              'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
          })
          .exactOptional(),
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
    .output(z.array(InstanceGroupSchema)),
  getGroupsListWithWorkspaces: oc
    .route({
      method: 'GET',
      path: '/groups/list_with_workspaces',
      tags: ['group'],
      summary: 'list instance groups with workspace information',
      successDescription: 'instance group list with workspaces',
    })
    .output(z.array(InstanceGroupWithWorkspacesSchema)),
  getGroupsGetName: oc
    .route({
      method: 'GET',
      path: '/groups/get/{name}',
      tags: ['group'],
      summary: 'get instance group',
      successDescription: 'instance group',
    })
    .input(z.object({ name: z.string() }))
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
      z.object({
        name: z.string(),
        summary: z.string().exactOptional(),
        external_id: z
          .string()
          .meta({
            description:
              'IdP group the SSO groups claim links this group to: a group id or a full path such as /operators/network-team. Blank or omitted leaves it unlinked.',
          })
          .exactOptional(),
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
      z.object({
        name: z.string(),
        new_summary: z.string(),
        instance_role: z
          .string()
          .nullable()
          .meta({
            description:
              "Instance-level role for group members. 'superadmin', 'devops', 'user' or empty to clear.",
          })
          .exactOptional(),
        external_id: z
          .string()
          .meta({
            description:
              'IdP group the SSO groups claim links this group to: a group id or a full path such as /operators/network-team. Omitted keeps the current link, blank clears it. Refused on a group SCIM provisioned.',
          })
          .exactOptional(),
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
    .input(z.object({ name: z.string() })),
  postGroupsAdduserName: oc
    .route({
      method: 'POST',
      path: '/groups/adduser/{name}',
      tags: ['group'],
      summary: 'add user to instance group',
      successDescription: 'user added to instance group',
    })
    .input(z.object({ name: z.string(), email: z.string() })),
  postGroupsRemoveuserName: oc
    .route({
      method: 'POST',
      path: '/groups/removeuser/{name}',
      tags: ['group'],
      summary: 'remove user from instance group',
      successDescription: 'user removed from instance group',
    })
    .input(z.object({ name: z.string(), email: z.string() })),
  getGroupsExport: oc
    .route({
      method: 'GET',
      path: '/groups/export',
      tags: ['group'],
      summary: 'export instance groups',
      successDescription: 'exported instance groups',
    })
    .output(z.array(ExportedInstanceGroupSchema)),
  postGroupsOverwrite: oc
    .route({
      method: 'POST',
      path: '/groups/overwrite',
      tags: ['group'],
      summary: 'overwrite instance groups',
      successDescription: 'success message',
    })
    .input(z.array(ExportedInstanceGroupSchema)),
  getWWorkspaceGroupsList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/groups/list',
      tags: ['group'],
      summary: 'list groups',
      successDescription: 'group list',
    })
    .input(
      z.object({
        workspace: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(GroupSchema)),
  getWWorkspaceGroupsListnames: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/groups/listnames',
      tags: ['group'],
      summary: 'list group names',
      successDescription: 'group list',
    })
    .input(z.object({ workspace: z.string(), only_member_of: z.stringbool().exactOptional() }))
    .output(z.array(z.string())),
  postWWorkspaceGroupsCreate: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/groups/create',
      tags: ['group'],
      summary: 'create group',
      successDescription: 'group created',
    })
    .input(
      z.object({ workspace: z.string(), name: z.string(), summary: z.string().exactOptional() }),
    ),
  postWWorkspaceGroupsUpdateName: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/groups/update/{name}',
      tags: ['group'],
      summary: 'update group',
      successDescription: 'group updated',
    })
    .input(
      z.object({ workspace: z.string(), name: z.string(), summary: z.string().exactOptional() }),
    ),
  deleteWWorkspaceGroupsDeleteName: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/groups/delete/{name}',
      tags: ['group'],
      summary: 'delete group',
      successDescription: 'group deleted',
    })
    .input(z.object({ workspace: z.string(), name: z.string() })),
  getWWorkspaceGroupsGetName: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/groups/get/{name}',
      tags: ['group'],
      summary: 'get group',
      successDescription: 'group',
    })
    .input(z.object({ workspace: z.string(), name: z.string() }))
    .output(GroupSchema),
  postWWorkspaceGroupsAdduserName: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/groups/adduser/{name}',
      tags: ['group'],
      summary: 'add user to group',
      successDescription: 'user added to group',
    })
    .input(
      z.object({ workspace: z.string(), name: z.string(), username: z.string().exactOptional() }),
    ),
  postWWorkspaceGroupsRemoveuserName: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/groups/removeuser/{name}',
      tags: ['group'],
      summary: 'remove user to group',
      successDescription: 'user removed from group',
    })
    .input(
      z.object({ workspace: z.string(), name: z.string(), username: z.string().exactOptional() }),
    ),
  getWWorkspaceGroupsHistoryGetName: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/groups_history/get/{name}',
      tags: ['group'],
      summary: 'get group permission history',
      successDescription: 'group permission history',
    })
    .input(
      z.object({
        workspace: z.string(),
        name: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          id: z.int().exactOptional(),
          changed_by: z.string().exactOptional(),
          changed_at: z.iso.datetime({ offset: true }).exactOptional(),
          change_type: z.string().exactOptional(),
          member_affected: z.string().nullable().exactOptional(),
        }),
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
      z.object({
        workspace: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        trigger_kind: z.string().exactOptional(),
        path: z.string().exactOptional(),
      }),
    )
    .output(z.array(TriggerHistoryEntrySchema)),
  getWWorkspaceFoldersList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/folders/list',
      tags: ['folder'],
      summary: 'list folders',
      successDescription: 'folder list',
    })
    .input(
      z.object({
        workspace: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(FolderSchema)),
  getWWorkspaceFoldersListnames: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/folders/listnames',
      tags: ['folder'],
      summary: 'list folder names',
      successDescription: 'folder list',
    })
    .input(
      z.object({
        workspace: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        only_member_of: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(z.string())),
  postWWorkspaceFoldersCreate: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/folders/create',
      tags: ['folder'],
      summary: 'create folder',
      successDescription: 'folder created',
    })
    .input(
      z.object({
        workspace: z.string(),
        name: z.string(),
        display_name: z.string().meta({ description: 'Defaults to the name.' }).exactOptional(),
        summary: z.string().exactOptional(),
        owners: z.array(z.string()).exactOptional(),
        extra_perms: z.record(z.string(), z.boolean()).exactOptional(),
        default_permissioned_as: FolderDefaultPermissionedAsSchema.exactOptional(),
        labels: z.array(z.string()).exactOptional(),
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
      z.object({
        workspace: z.string(),
        name: z.string(),
        summary: z.string().exactOptional(),
        display_name: z.string().exactOptional(),
        owners: z.array(z.string()).exactOptional(),
        extra_perms: z.record(z.string(), z.boolean()).exactOptional(),
        default_permissioned_as: FolderDefaultPermissionedAsSchema.exactOptional(),
        labels: z.array(z.string()).exactOptional(),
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
    .input(z.object({ workspace: z.string(), name: z.string() })),
  getWWorkspaceFoldersGetName: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/folders/get/{name}',
      tags: ['folder'],
      summary: 'get folder',
      successDescription: 'folder',
    })
    .input(z.object({ workspace: z.string(), name: z.string() }))
    .output(FolderSchema),
  getWWorkspaceFoldersExistsName: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/folders/exists/{name}',
      tags: ['folder'],
      summary: 'exists folder',
      successDescription: 'folder exists',
    })
    .input(z.object({ workspace: z.string(), name: z.string() }))
    .output(z.boolean()),
  getWWorkspaceFoldersGetusageName: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/folders/getusage/{name}',
      tags: ['folder'],
      summary: 'get folder usage',
      successDescription: 'folder',
    })
    .input(z.object({ workspace: z.string(), name: z.string() }))
    .output(
      z.object({
        scripts: z.number(),
        flows: z.number(),
        apps: z.number(),
        resources: z.number().meta({ description: 'resources other than AI agents' }),
        agents: z.number().meta({ description: 'saved AI agents (resources of type `ai_agent`)' }),
        variables: z.number(),
        schedules: z.number(),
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
    .input(z.object({ workspace: z.string(), name: z.string(), owner: z.string() })),
  postWWorkspaceFoldersRemoveownerName: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/folders/removeowner/{name}',
      tags: ['folder'],
      summary: 'remove owner to folder',
      successDescription: 'owner removed from folder',
    })
    .input(
      z.object({
        workspace: z.string(),
        name: z.string(),
        owner: z.string(),
        write: z.boolean().exactOptional(),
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
      z.object({
        workspace: z.string(),
        name: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          id: z.int().exactOptional(),
          changed_by: z.string().exactOptional(),
          changed_at: z.iso.datetime({ offset: true }).exactOptional(),
          change_type: z.string().exactOptional(),
          affected: z.string().nullable().exactOptional(),
        }),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ping_since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(WorkerPingSchema)),
  getWorkersExistsWorkersWithTags: oc
    .route({
      method: 'GET',
      path: '/workers/exists_workers_with_tags',
      tags: ['worker'],
      summary: 'exists workers with tags',
      successDescription: 'map of tags to whether at least one worker with the tag exists',
    })
    .input(z.object({ tags: z.string(), workspace: z.string().exactOptional() }))
    .output(z.record(z.string(), z.boolean())),
  getWorkersQueueMetrics: oc
    .route({
      method: 'GET',
      path: '/workers/queue_metrics',
      tags: ['worker'],
      summary: 'get queue metrics',
      successDescription: 'metrics',
    })
    .output(
      z.array(
        z.object({
          id: z.string(),
          values: z.array(z.object({ created_at: z.string(), value: z.number() })),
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
      z.object({
        window_secs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        worker_group: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
        order_by: z.enum(['total_duration', 'max_memory', 'cpu']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(RunnableStatsSchema)),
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
      z.object({
        window_secs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        from: z.int().meta({ description: 'start of the window, in epoch milliseconds' }),
        to: z.int().meta({ description: 'end of the window, in epoch milliseconds' }),
        tags: z.array(
          z.object({
            tag: z.string(),
            count: z
              .array(z.array(z.number()))
              .meta({ description: '[epoch ms, jobs waiting more than 3 seconds] vertices' }),
            delay: z
              .array(z.array(z.number()))
              .meta({ description: '[epoch ms, seconds the next job has waited] vertices' }),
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
      z.array(
        z.object({
          tag: z.string(),
          waiting: z
            .int()
            .meta({ description: 'jobs due for more than 3 seconds that no worker has picked up' }),
          delay: z
            .number()
            .meta({
              description:
                'seconds the job the next pull would take has been waiting, absent when none is',
            })
            .exactOptional(),
          running: z.int(),
          workers: z
            .int()
            .meta({ description: 'workers that pinged in the last minute and pull this tag' }),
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
    .output(z.record(z.string(), z.int())),
  getWorkersQueueRunningCounts: oc
    .route({
      method: 'GET',
      path: '/workers/queue_running_counts',
      tags: ['worker'],
      summary: 'get counts of currently running jobs per tag',
      successDescription: 'queue running counts',
    })
    .output(z.record(z.string(), z.int())),
  getWorkersWorkspaceFairnessEvents: oc
    .route({
      method: 'GET',
      path: '/workers/workspace_fairness_events',
      tags: ['worker'],
      summary: 'list last 100 workspace-fairness cap/uncap events (cloud-only)',
      successDescription: 'workspace fairness events (empty on non-cloud)',
    })
    .output(
      z.array(
        z.object({
          timestamp: z.iso.datetime({ offset: true }),
          operation: z.string(),
          workspace_id: z.string().nullable().exactOptional(),
          parameters: z.any().nullable().exactOptional(),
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
    .output(z.array(z.object({ name: z.string(), config: z.any() }))),
  getConfigsGetName: oc
    .route({
      method: 'GET',
      path: '/configs/get/{name}',
      tags: ['config'],
      summary: 'get config',
      successDescription: 'a config',
    })
    .input(z.object({ name: z.string() }))
    .output(ConfigsSchema),
  postConfigsUpdateName: oc
    .route({
      method: 'POST',
      path: '/configs/update/{name}',
      tags: ['config'],
      summary: 'Update config',
      successDescription: 'Update a worker group',
    })
    .input(z.object({ name: z.string() })),
  deleteConfigsUpdateName: oc
    .route({
      method: 'DELETE',
      path: '/configs/update/{name}',
      tags: ['config'],
      summary: 'Delete Config',
      successDescription: 'Delete config',
    })
    .input(z.object({ name: z.string() })),
  getConfigsList: oc
    .route({
      method: 'GET',
      path: '/configs/list',
      tags: ['config'],
      summary: 'list configs',
      successDescription: 'list of configs',
    })
    .output(z.array(ConfigSchema)),
  getConfigsListAutoscalingEventsWorkerGroup: oc
    .route({
      method: 'GET',
      path: '/configs/list_autoscaling_events/{worker_group}',
      tags: ['config'],
      summary: 'List autoscaling events',
      successDescription: 'List of autoscaling events',
    })
    .input(
      z.object({
        worker_group: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(AutoscalingEventSchema)),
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
      z.object({ worker_group: z.string(), include_decisions: z.stringbool().exactOptional() }),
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
    .input(z.object({ worker_group: z.string(), record: z.boolean() })),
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
      z.object({
        worker_group: z.string(),
        desired_workers: z.int().min(0),
        integration: z
          .object({
            type: z.enum(['script', 'kubernetes', 'dryrun']),
            path: z.string().exactOptional(),
            tag: z.string().exactOptional(),
          })
          .meta({
            description: "The integration to run, as in the worker group's autoscaling config",
          }),
      }),
    )
    .output(z.object({ job_id: z.string().nullable().exactOptional() })),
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
    .output(z.array(z.string())),
  getConfigsListAllWorkspaceDependencies: oc
    .route({
      method: 'GET',
      path: '/configs/list_all_workspace_dependencies',
      tags: ['config'],
      summary: 'list all workspace dependencies',
      successDescription: 'a list of workspace dependency summaries',
    })
    .output(
      z.array(
        z.object({
          workspace_id: z.string(),
          name: z.string().exactOptional(),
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
      z.array(
        z.object({
          workspace_id: z.string(),
          path: z.string(),
          language: ScriptLangSchema,
          workspace_dep_names: z.array(z.string()),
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
    .input(z.object({ worker_group: z.string(), tags: z.array(z.string()), exp: z.int() }))
    .output(z.string()),
  postAgentWorkersBlacklistToken: oc
    .route({
      method: 'POST',
      path: '/agent_workers/blacklist_token',
      tags: ['agent_workers'],
      summary: 'blacklist agent token (requires super admin)',
      successDescription: 'token blacklisted successfully',
    })
    .input(
      z.object({
        token: z.string().meta({ description: 'The agent token to blacklist' }),
        expires_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Optional expiration date for the blacklist entry' })
          .exactOptional(),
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
      z.object({
        token: z.string().meta({ description: 'The agent token to remove from blacklist' }),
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
    .input(z.object({ include_expired: z.stringbool().default(false).exactOptional() }))
    .output(
      z.array(
        z.object({
          token: z.string().meta({ description: 'The blacklisted token (without prefix)' }),
          expires_at: z.iso
            .datetime({ offset: true })
            .meta({ description: 'When the blacklist entry expires' }),
          blacklisted_at: z.iso
            .datetime({ offset: true })
            .meta({ description: 'When the token was blacklisted' }),
          blacklisted_by: z
            .string()
            .meta({ description: 'Email of the user who blacklisted the token' }),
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
      z
        .string()
        .meta({ description: 'Minimum semantic version across all workers (e.g. "1.583.0")' }),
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
    .input(z.object({ workspace: z.string(), principal: z.string() }))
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        kind: z.enum([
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
    .output(z.record(z.string(), z.boolean())),
  postWWorkspaceAclsAddKindPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/acls/add/{kind}/{path}',
      tags: ['granular_acl'],
      summary: 'add granular acls',
      successDescription: 'granular acl added',
    })
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        kind: z.enum([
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
        owner: z.string(),
        write: z.boolean().exactOptional(),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        kind: z.enum([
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
        owner: z.string(),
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
      z.object({
        workspace: z.string(),
        trigger_kind: CaptureTriggerKindSchema,
        path: z.string(),
        is_flow: z.boolean(),
        trigger_config: z.object({}).exactOptional(),
      }),
    )
    .output(z.object({})),
  postWWorkspaceCapturePingConfigTriggerKindRunnableKindPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/capture/ping_config/{trigger_kind}/{runnable_kind}/{path}',
      tags: ['capture'],
      summary: 'ping capture config',
      successDescription: 'capture config pinged',
    })
    .input(
      z.object({
        workspace: z.string(),
        trigger_kind: CaptureTriggerKindSchema,
        runnable_kind: z.enum(['script', 'flow']),
        path: z.string(),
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
      z.object({
        workspace: z.string(),
        runnable_kind: z.enum(['script', 'flow']),
        path: z.string(),
      }),
    )
    .output(z.array(CaptureConfigSchema)),
  getWWorkspaceCaptureListRunnableKindPath: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/capture/list/{runnable_kind}/{path}',
      tags: ['capture'],
      summary: 'list captures for a script or flow',
      successDescription: 'list of captures for a script or flow',
    })
    .input(
      z.object({
        workspace: z.string(),
        runnable_kind: z.enum(['script', 'flow']),
        path: z.string(),
        trigger_kind: CaptureTriggerKindSchema.exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(CaptureSchema)),
  postWWorkspaceCaptureMoveRunnableKindPath: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/capture/move/{runnable_kind}/{path}',
      tags: ['capture'],
      summary: 'move captures and configs for a script or flow',
      successDescription: 'captures and configs moved',
    })
    .input(
      z.object({
        workspace: z.string(),
        runnable_kind: z.enum(['script', 'flow']),
        path: z.string(),
        new_path: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        workspace: z.string(),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        workspace: z.string(),
        path: z.string().exactOptional(),
        favorite_kind: z
          .enum(['flow', 'app', 'script', 'raw_app', 'asset', 'agent'])
          .exactOptional(),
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
      z.object({
        workspace: z.string(),
        path: z.string().exactOptional(),
        favorite_kind: z
          .enum(['flow', 'app', 'script', 'raw_app', 'asset', 'agent'])
          .exactOptional(),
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
      z.object({
        workspace: z.string(),
        runnable_id: z.string().exactOptional(),
        runnable_type: RunnableTypeSchema.exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        args: z.string().exactOptional(),
        include_preview: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(InputSchema)),
  getWWorkspaceInputsJobOrInputIdArgs: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/inputs/{jobOrInputId}/args',
      tags: ['input'],
      summary: 'Get args from history or saved input',
      successDescription: 'args',
    })
    .input(
      z.object({
        workspace: z.string(),
        jobOrInputId: z.string(),
        input: z.stringbool().exactOptional(),
        allow_large: z.stringbool().exactOptional(),
      }),
    )
    .output(z.any()),
  getWWorkspaceInputsList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/inputs/list',
      tags: ['input'],
      summary: 'List saved Inputs for a Runnable',
      successDescription: 'Saved Inputs for a Runnable',
    })
    .input(
      z.object({
        workspace: z.string(),
        runnable_id: z.string().exactOptional(),
        runnable_type: RunnableTypeSchema.exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.array(InputSchema)),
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
      z.object({
        workspace: z.string(),
        runnable_id: z.string().exactOptional(),
        runnable_type: RunnableTypeSchema.exactOptional(),
        name: z.string(),
        args: z.object({}),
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
      z.object({ workspace: z.string(), id: z.string(), name: z.string(), is_public: z.boolean() }),
    ),
  postWWorkspaceInputsDeleteInput: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/inputs/delete/{input}',
      tags: ['input'],
      summary: 'Delete a Saved Input',
      successDescription: 'Input deleted',
    })
    .input(z.object({ workspace: z.string(), input: z.string() })),
  postWWorkspaceJobHelpersDuckdbConnectionSettings: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/job_helpers/duckdb_connection_settings',
      tags: ['helpers'],
      summary:
        'Converts an S3 resource to the set of instructions necessary to connect DuckDB to an S3 bucket',
      successDescription: 'Connection settings',
    })
    .input(z.object({ workspace: z.string(), s3_resource: S3ResourceSchema.exactOptional() }))
    .output(z.object({ connection_settings_str: z.string().exactOptional() })),
  postWWorkspaceJobHelpersV2DuckdbConnectionSettings: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/job_helpers/v2/duckdb_connection_settings',
      tags: ['helpers'],
      summary:
        'Converts an S3 resource to the set of instructions necessary to connect DuckDB to an S3 bucket',
      successDescription: 'Connection settings',
    })
    .input(z.object({ workspace: z.string(), s3_resource_path: z.string().exactOptional() }))
    .output(
      z.object({
        connection_settings_str: z.string(),
        azure_container_path: z.string().exactOptional(),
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
    .input(z.object({ workspace: z.string(), s3_resource: S3ResourceSchema.exactOptional() }))
    .output(
      z.object({
        endpoint_url: z.string(),
        key: z.string().exactOptional(),
        secret: z.string().exactOptional(),
        use_ssl: z.boolean(),
        cache_regions: z.boolean(),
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
    .input(z.object({ workspace: z.string(), s3_resource_path: z.string().exactOptional() }))
    .output(
      z.object({
        s3fs_args: z.object({
          endpoint_url: z.string(),
          key: z.string().exactOptional(),
          secret: z.string().exactOptional(),
          use_ssl: z.boolean(),
          cache_regions: z.boolean(),
          client_kwargs: PolarsClientKwargsSchema,
        }),
        storage_options: z.object({
          aws_endpoint_url: z.string(),
          aws_access_key_id: z.string().exactOptional(),
          aws_secret_access_key: z.string().exactOptional(),
          aws_region: z.string(),
          aws_allow_http: z.string(),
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
    .input(z.object({ workspace: z.string(), s3_resource_path: z.string().exactOptional() }))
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
    .input(z.object({ workspace: z.string(), storage: z.string().exactOptional() }))
    .output(z.object({ bucket: z.string().nullable().exactOptional() })),
  getWWorkspaceJobHelpersTestConnection: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/job_helpers/test_connection',
      tags: ['helpers'],
      summary: 'Test connection to the workspace object storage',
      successDescription: 'Connection settings',
    })
    .input(
      z.object({
        workspace: z.string(),
        storage: z.string().exactOptional(),
        s3_resource_path: z.string().exactOptional(),
      }),
    )
    .output(z.any()),
  getWWorkspaceJobHelpersStorageUsage: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/job_helpers/storage_usage',
      tags: ['helpers'],
      summary:
        'Get the storage usage of the workspace object storage, per configured storage. On Community Edition, also returns the workspace storage quota.',
      successDescription: 'Storage usage',
    })
    .input(z.object({ workspace: z.string(), refresh: z.stringbool().exactOptional() }))
    .output(
      z.object({
        total_bytes: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        quota_bytes: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'only present on Community Edition, where workspace storage is capped',
          })
          .exactOptional(),
        storages: z.array(
          z.object({
            storage: z.string(),
            bytes: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
            computed_at: z.iso.datetime({ offset: true }),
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
      z.object({
        workspace: z.string(),
        max_keys: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        marker: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        search: z.string().exactOptional(),
        storage: z.string().exactOptional(),
        s3_resource_path: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        next_marker: z.string().exactOptional(),
        windmill_large_files: z.array(WindmillLargeFileSchema),
        restricted_access: z.boolean().exactOptional(),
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
      z.object({
        workspace: z.string(),
        prefix: z.string().exactOptional(),
        max_keys: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(100)
          .exactOptional(),
        page_token: z.string().exactOptional(),
        storage: z.string().exactOptional(),
        s3_resource_path: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        folders: z.array(StorageFolderSchema),
        files: z.array(StorageFileSchema),
        next_page_token: z
          .string()
          .meta({ description: 'When set, more entries remain at this level' })
          .exactOptional(),
        restricted_access: z.boolean(),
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
      z.object({
        workspace: z.string(),
        file_key: z.string(),
        storage: z.string().exactOptional(),
        s3_resource_path: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        file_key: z.string(),
        file_size_in_bytes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        file_mime_type: z.string().exactOptional(),
        csv_separator: z.string().exactOptional(),
        csv_has_header: z.stringbool().exactOptional(),
        read_bytes_from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        read_bytes_length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        storage: z.string().exactOptional(),
        s3_resource_path: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        max_keys: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        marker: z.string().exactOptional(),
        prefix: z
          .string()
          .meta({ description: 'Must follow format gitrepos/{workspace_id}/{resource_path}/...' })
          .exactOptional(),
        storage: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        next_marker: z.string().exactOptional(),
        windmill_large_files: z.array(WindmillLargeFileSchema),
        restricted_access: z.boolean().exactOptional(),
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
      z.object({
        workspace: z.string(),
        file_key: z
          .string()
          .meta({ description: 'Must follow format gitrepos/{workspace_id}/{resource_path}/...' }),
        file_size_in_bytes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        file_mime_type: z.string().exactOptional(),
        csv_separator: z.string().exactOptional(),
        csv_has_header: z.stringbool().exactOptional(),
        read_bytes_from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        read_bytes_length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        storage: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        file_key: z
          .string()
          .meta({ description: 'Must follow format gitrepos/{workspace_id}/{resource_path}/...' }),
        storage: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        file_key: z.string(),
        marker_file: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        exists: z.boolean().meta({ description: 'Whether the path exists' }),
        is_folder: z
          .boolean()
          .meta({ description: 'Whether the path is a folder (true) or file (false)' }),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        sort_col: z.string().exactOptional(),
        sort_desc: z.stringbool().exactOptional(),
        search_col: z.string().exactOptional(),
        search_term: z.string().exactOptional(),
        storage: z.string().exactOptional(),
        s3_resource_path: z.string().exactOptional(),
        filters: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        search_col: z.string().exactOptional(),
        search_term: z.string().exactOptional(),
        storage: z.string().exactOptional(),
        s3_resource_path: z.string().exactOptional(),
        csv_separator: z.string().exactOptional(),
        csv_has_header: z.stringbool().exactOptional(),
        filters: z.string().exactOptional(),
      }),
    )
    .output(z.object({ count: z.number().exactOptional() })),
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
      z.object({
        workspace: z.string(),
        path: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        sort_col: z.string().exactOptional(),
        sort_desc: z.stringbool().exactOptional(),
        search_col: z.string().exactOptional(),
        search_term: z.string().exactOptional(),
        storage: z.string().exactOptional(),
        s3_resource_path: z.string().exactOptional(),
        csv_separator: z.string().exactOptional(),
        csv_has_header: z.stringbool().exactOptional(),
        filters: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        file_key: z.string(),
        storage: z.string().exactOptional(),
        s3_resource_path: z.string().exactOptional(),
      }),
    )
    .output(z.any()),
  getWWorkspaceJobHelpersMoveS3File: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/job_helpers/move_s3_file',
      tags: ['helpers'],
      summary: 'Move a S3 file from one path to the other within the same bucket',
      successDescription: 'Confirmation',
    })
    .input(
      z.object({
        workspace: z.string(),
        src_file_key: z.string(),
        dest_file_key: z.string(),
        storage: z.string().exactOptional(),
        s3_resource_path: z.string().exactOptional(),
      }),
    )
    .output(z.any()),
  postWWorkspaceJobHelpersUploadS3File: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/job_helpers/upload_s3_file',
      tags: ['helpers'],
      summary: 'Upload file to S3 bucket',
      successDescription: 'File upload status',
    })
    .input(
      z.object({
        workspace: z.string(),
        file_key: z.string().exactOptional(),
        file_extension: z.string().exactOptional(),
        s3_resource_path: z.string().exactOptional(),
        resource_type: z.string().exactOptional(),
        storage: z.string().exactOptional(),
        content_type: z.string().exactOptional(),
        content_disposition: z.string().exactOptional(),
      }),
    )
    .output(z.object({ file_key: z.string() })),
  postWWorkspaceJobHelpersUploadGitRepoFileToInstanceStorage: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/job_helpers/upload_git_repo_file_to_instance_storage',
      tags: ['helpers'],
      summary: 'Upload a file to the instance storage gitrepos section for viewing',
      successDescription: 'File upload status',
    })
    .input(
      z.object({
        workspace: z.string(),
        file_key: z.string().exactOptional(),
        file_extension: z.string().exactOptional(),
        s3_resource_path: z.string().exactOptional(),
        resource_type: z.string().exactOptional(),
        storage: z.string().exactOptional(),
        content_type: z.string().exactOptional(),
        content_disposition: z.string().exactOptional(),
      }),
    )
    .output(z.object({ file_key: z.string() })),
  getWWorkspaceJobHelpersDownloadS3File: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/job_helpers/download_s3_file',
      tags: ['helpers'],
      summary: 'Download file from S3 bucket',
      successDescription: 'Chunk of the downloaded file',
    })
    .input(
      z.object({
        workspace: z.string(),
        file_key: z.string(),
        s3_resource_path: z.string().exactOptional(),
        resource_type: z.string().exactOptional(),
        storage: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        file_key: z.string(),
        s3_resource_path: z.string().exactOptional(),
        resource_type: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        timeseries_max_datapoints: z.int().exactOptional(),
        from_timestamp: z.iso.datetime({ offset: true }).exactOptional(),
        to_timestamp: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(
      z.object({
        metrics_metadata: z.array(MetricMetadataSchema).exactOptional(),
        scalar_metrics: z.array(ScalarMetricSchema).exactOptional(),
        timeseries_metrics: z.array(TimeseriesMetricSchema).exactOptional(),
      }),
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
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        percent: z.int().exactOptional(),
        flow_job_id: z.uuid().exactOptional(),
      }),
    )
    .output(z.any()),
  getWWorkspaceJobMetricsGetProgressId: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/job_metrics/get_progress/{id}',
      tags: ['metrics'],
      summary: 'get job progress',
      successDescription: 'job progress between 0 and 99',
    })
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .output(z.int()),
  getServiceLogsListFiles: oc
    .route({
      method: 'GET',
      path: '/service_logs/list_files',
      tags: ['service_logs'],
      summary: 'list log files ordered by timestamp',
      successDescription: 'time',
    })
    .input(
      z.object({
        before: z.iso.datetime({ offset: true }).exactOptional(),
        after: z.iso.datetime({ offset: true }).exactOptional(),
        with_error: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          hostname: z.string(),
          mode: z.string(),
          worker_group: z.string().exactOptional(),
          log_ts: z.iso.datetime({ offset: true }),
          file_path: z.string(),
          ok_lines: z.int().exactOptional(),
          err_lines: z.int().exactOptional(),
          json_fmt: z.boolean(),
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
    .input(z.object({ path: z.string() })),
  getConcurrencyGroupsList: oc
    .route({
      method: 'GET',
      path: '/concurrency_groups/list',
      tags: ['concurrencyGroups'],
      summary: 'List all concurrency groups',
      successDescription: 'all concurrency groups',
    })
    .output(z.array(ConcurrencyGroupSchema)),
  deleteConcurrencyGroupsPruneConcurrencyId: oc
    .route({
      method: 'DELETE',
      path: '/concurrency_groups/prune/{concurrency_id}',
      tags: ['concurrencyGroups'],
      summary: 'Delete concurrency group',
      successDescription: 'concurrency group removed',
    })
    .input(z.object({ concurrency_id: z.string() }))
    .output(z.object({})),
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
    .input(z.object({ id: z.uuid() }))
    .output(z.string()),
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
    .input(z.object({ id: z.uuid() }))
    .output(
      z
        .object({
          key: z.string(),
          deferred_from: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({
              description:
                'When the job was first due. Set the first time its concurrency limit held it back, and kept after it ran.',
            })
            .exactOptional(),
          released_at: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({
              description:
                'When the concurrency limit let in a job it had held back, as the time the job was last due. The rest until it started is queue time.',
            })
            .exactOptional(),
        })
        .nullable(),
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
      z.object({
        workspace: z.string(),
        concurrency_key: z.string().exactOptional(),
        row_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        created_by: z.string().exactOptional(),
        label: z.string().exactOptional(),
        parent_job: z.uuid().exactOptional(),
        script_path_exact: z.string().exactOptional(),
        script_path_start: z.string().exactOptional(),
        schedule_path: z.string().exactOptional(),
        script_hash: z.string().exactOptional(),
        started_before: z.iso.datetime({ offset: true }).exactOptional(),
        started_after: z.iso.datetime({ offset: true }).exactOptional(),
        running: z.stringbool().exactOptional(),
        scheduled_for_before_now: z.stringbool().exactOptional(),
        completed_before: z.iso.datetime({ offset: true }).exactOptional(),
        completed_after: z.iso.datetime({ offset: true }).exactOptional(),
        created_before_queue: z.iso.datetime({ offset: true }).exactOptional(),
        created_after_queue: z.iso.datetime({ offset: true }).exactOptional(),
        job_kinds: z.string().exactOptional(),
        args: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        result: z.string().exactOptional(),
        allow_wildcards: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        trigger_kind: z.string().exactOptional(),
        is_skipped: z.stringbool().exactOptional(),
        resolved: z.stringbool().exactOptional(),
        is_flow_step: z.stringbool().exactOptional(),
        has_null_parent: z.stringbool().exactOptional(),
        success: z.stringbool().exactOptional(),
        status: z.enum(['success', 'failure', 'canceled', 'skipped']).exactOptional(),
        all_workspaces: z.stringbool().exactOptional(),
        is_not_schedule: z.stringbool().exactOptional(),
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
      z.object({
        workspace: z.string(),
        search_query: z.string(),
        pagination_offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        query_parse_errors: z
          .array(z.string())
          .meta({ description: "a list of the terms that couldn't be parsed (and thus ignored)" })
          .exactOptional(),
        hits: z
          .array(JobSearchHitSchema)
          .meta({ description: 'the jobs that matched the query' })
          .exactOptional(),
        hit_count: z
          .number()
          .meta({ description: 'how many jobs matched in total' })
          .exactOptional(),
        index_metadata: z
          .object({
            indexed_until: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Datetime of the most recently indexed job' })
              .exactOptional(),
            lost_lock_ownership: z
              .boolean()
              .meta({ description: 'Is the current indexer service being replaced' })
              .exactOptional(),
            max_index_time_window_secs: z
              .number()
              .meta({ description: 'Maximum time window in seconds for indexing' })
              .exactOptional(),
          })
          .meta({ description: 'Metadata about the index current state' })
          .exactOptional(),
      }),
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
      z.object({
        search_query: z.string(),
        mode: z.string(),
        worker_group: z.string().exactOptional(),
        hostname: z.string(),
        min_ts: z.iso.datetime({ offset: true }).exactOptional(),
        max_ts: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(
      z.object({
        query_parse_errors: z
          .array(z.string())
          .meta({ description: "a list of the terms that couldn't be parsed (and thus ignored)" })
          .exactOptional(),
        hits: z
          .array(LogSearchHitSchema)
          .meta({ description: 'the log lines that matched the query, newest first' })
          .exactOptional(),
      }),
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
      z.object({
        search_query: z.string(),
        min_ts: z.iso.datetime({ offset: true }).exactOptional(),
        max_ts: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(
      z.object({
        query_parse_errors: z
          .array(z.string())
          .meta({ description: "a list of the terms that couldn't be parsed (and thus ignored)" })
          .exactOptional(),
        count_per_host: z
          .object({})
          .meta({ description: 'count of log lines that matched the query per hostname' })
          .exactOptional(),
      }),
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
      z.object({
        job_index_disk_size_bytes: z.int().nullable().exactOptional(),
        log_index_disk_size_bytes: z.int().nullable().exactOptional(),
      }),
    ),
  deleteIndexerDeleteIdxName: oc
    .route({
      method: 'DELETE',
      path: '/indexer/delete/{idx_name}',
      tags: ['indexSearch'],
      summary: 'Clear an index and restart the indexer.',
      successDescription: 'idx to be deleted and indexer restarting',
    })
    .input(z.object({ idx_name: z.enum(['JobIndex', 'ServiceLogIndex']) })),
  getIndexerStorage: oc
    .route({
      method: 'GET',
      path: '/indexer/storage',
      tags: ['indexSearch'],
      summary: 'Get index storage sizes (disk and S3).',
      successDescription: 'storage sizes for each index',
    })
    .output(
      z.object({
        job_index: z
          .object({
            disk_size_bytes: z.int().nullable().exactOptional(),
            s3_size_bytes: z.int().nullable().exactOptional(),
          })
          .exactOptional(),
        service_log_index: z
          .object({
            disk_size_bytes: z.int().nullable().exactOptional(),
            s3_size_bytes: z.int().nullable().exactOptional(),
          })
          .exactOptional(),
      }),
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
      z.object({
        job_indexer: z
          .object({
            is_alive: z.boolean().exactOptional(),
            state: z.enum(['running', 'stale', 'never_started']).exactOptional(),
            last_locked_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
            owner: z.string().nullable().exactOptional(),
            storage: z
              .object({
                disk_size_bytes: z.int().nullable().exactOptional(),
                s3_size_bytes: z.int().nullable().exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
        log_indexer: z
          .object({
            is_alive: z.boolean().exactOptional(),
            state: z.enum(['running', 'stale', 'never_started']).exactOptional(),
            last_locked_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
            owner: z.string().nullable().exactOptional(),
            storage: z
              .object({
                disk_size_bytes: z.int().nullable().exactOptional(),
                s3_size_bytes: z.int().nullable().exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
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
      z.object({
        workspace: z.string(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(50)
          .exactOptional(),
        cursor_created_at: z.iso.datetime({ offset: true }).exactOptional(),
        cursor_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        asset_path: z.string().exactOptional(),
        usage_path: z.string().exactOptional(),
        asset_kinds: z.string().exactOptional(),
        path: z.string().exactOptional(),
        columns: z.string().exactOptional(),
        broad_filter: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        assets: z.array(
          z.object({
            path: z.string(),
            kind: AssetKindSchema,
            usages: z.array(
              z.object({
                path: z.string(),
                kind: AssetUsageKindSchema,
                access_type: AssetUsageAccessTypeSchema.exactOptional(),
                columns: z
                  .record(z.string(), AssetUsageAccessTypeSchema)
                  .meta({ description: 'The columns used (for tables)' })
                  .exactOptional(),
                created_at: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'When the asset was detected' })
                  .exactOptional(),
                metadata: z
                  .object({
                    runnable_path: z
                      .string()
                      .meta({
                        description:
                          "The path of the script/flow that was run (only present when kind is 'job')",
                      })
                      .exactOptional(),
                    job_kind: z
                      .string()
                      .meta({
                        description:
                          "The kind of job (script, flow, preview, etc.) (only present when kind is 'job')",
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
              }),
            ),
            metadata: z
              .object({
                resource_type: z
                  .string()
                  .meta({
                    description: "The type of the resource (only present when kind is 'resource')",
                  })
                  .exactOptional(),
              })
              .exactOptional(),
          }),
        ),
        next_cursor: z
          .object({
            created_at: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Timestamp to use for next page' })
              .exactOptional(),
            id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'ID to use for next page' })
              .exactOptional(),
          })
          .nullable()
          .meta({ description: 'Cursor for the next page (null if no more pages)' })
          .exactOptional(),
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
      z.object({
        workspace: z.string(),
        usages: z.array(z.object({ path: z.string(), kind: AssetUsageKindSchema })),
      }),
    )
    .output(
      z.array(
        z.array(
          z.object({
            path: z.string(),
            kind: AssetKindSchema,
            access_type: AssetUsageAccessTypeSchema.exactOptional(),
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
    .input(z.object({ workspace: z.string() }))
    .output(z.array(z.object({ path: z.string().meta({ description: 'The asset path' }) }))),
  getWWorkspaceAssetsGraph: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/assets/graph',
      tags: ['asset'],
      summary: 'Get the workspace-wide asset <-> runnable graph',
      successDescription: 'asset graph nodes, lineage edges and trigger edges',
    })
    .input(
      z.object({
        workspace: z.string(),
        asset_kinds: z.string().exactOptional(),
        folder: z.string().exactOptional(),
        dbt_script_hash: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        asset_path: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).min(1).max(1000),
        ),
        dbt_script_hash: z.string().exactOptional(),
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
    .input(z.object({ workspace: z.string() }))
    .output(
      z.array(
        z.object({
          name: z.string(),
          params: z.string().meta({ description: 'verbatim parameter list' }),
          body: z.string().meta({ description: 'verbatim body after AS [TABLE]' }),
          is_table: z.boolean(),
          provider_path: z.string().meta({ description: 'path of the `// macros` library script' }),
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
    .input(z.object({ workspace: z.string() }))
    .output(
      z.array(
        z.object({
          folder: z.string().meta({ description: 'The folder name (without the `f/` prefix)' }),
          script_count: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'Number of pipeline-member scripts in the folder' }),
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
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.array(MaterializedPartitionSchema)),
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
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .output(z.uuid().nullable()),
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
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.uuid().nullable()),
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
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        asset_kinds: z.string().exactOptional(),
        folder: z.string().exactOptional(),
        dbt_script_hash: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        asset_path: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).min(1).max(1000),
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
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .output(z.array(AssetProgressSchema)),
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
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .output(
      z.object({
        truncated: z
          .boolean()
          .meta({ description: 'whether the run touched more assets than are listed' }),
        assets: z.array(
          z.object({
            path: z.string(),
            kind: AssetKindSchema,
            access_type: AssetUsageAccessTypeSchema.exactOptional(),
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
      z.object({ workspace: z.string(), path: z.string(), from: z.iso.date(), to: z.iso.date() }),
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
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.array(AssetSchemaVersionSchema)),
  getWWorkspaceVolumesList: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/volumes/list',
      tags: ['volume'],
      summary: 'List all volumes in the workspace',
      successDescription: 'list of volumes',
    })
    .input(z.object({ workspace: z.string() }))
    .output(z.array(VolumeSchema)),
  getWWorkspaceVolumesStorage: oc
    .route({
      method: 'GET',
      path: '/w/{workspace}/volumes/storage',
      tags: ['volume'],
      summary: 'Get the volume storage name (secondary storage) or null for primary',
      successDescription: 'volume storage name or null',
    })
    .input(z.object({ workspace: z.string() }))
    .output(z.string().nullable()),
  postWWorkspaceVolumesCreate: oc
    .route({
      method: 'POST',
      path: '/w/{workspace}/volumes/create',
      tags: ['volume'],
      summary: 'Create a new volume',
      successDescription: 'volume created',
    })
    .input(z.object({ workspace: z.string(), name: z.string() })),
  deleteWWorkspaceVolumesDeleteName: oc
    .route({
      method: 'DELETE',
      path: '/w/{workspace}/volumes/delete/{name}',
      tags: ['volume'],
      summary: 'Delete a volume (admin only)',
      successDescription: 'volume deleted',
    })
    .input(z.object({ workspace: z.string(), name: z.string() })),
  getMcpWWorkspaceListTools: oc
    .route({
      method: 'GET',
      path: '/mcp/w/{workspace}/list_tools',
      tags: ['mcp'],
      summary: 'list available MCP tools',
      successDescription: 'list of MCP tools available for the workspace',
    })
    .input(z.object({ workspace: z.string() }))
    .output(z.array(EndpointToolSchema)),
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
    .input(z.object({ client_id: z.string() }))
    .output(
      z.object({
        client_id: z.string(),
        client_name: z
          .string()
          .meta({ description: 'The name the client chose when it registered, unverified.' }),
        redirect_uris: z.array(z.string()),
        created_at: z.iso.datetime({ offset: true }),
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
      z.object({
        mcp_server_url: z
          .string()
          .meta({ description: 'URL of the MCP server to discover OAuth metadata from' }),
      }),
    )
    .output(
      z.object({
        scopes_supported: z.array(z.string()).exactOptional(),
        authorization_endpoint: z.string().exactOptional(),
        token_endpoint: z.string().exactOptional(),
        registration_endpoint: z.string().exactOptional(),
        supports_dynamic_registration: z.boolean().exactOptional(),
      }),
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
    .input(z.object({ mcp_server_url: z.string(), scopes: z.string().exactOptional() })),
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
    .input(z.object({ code: z.string(), state: z.string() })),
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
      z.object({
        workspace: z.string(),
        folder: z.string(),
        slug: HubProjectSlugSchema,
        name: z.string(),
        summary: z.string(),
        readme: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        folder: z.string(),
        summary: z.string(),
        app: z.string(),
        description: z.string().exactOptional(),
        kind: z.string().exactOptional(),
        content: z.string(),
        language: z.string(),
        schema: z.object({}).exactOptional(),
        lockfile: z.string().exactOptional(),
        path: z.string().exactOptional(),
        source_path: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        folder: z.string(),
        flow: PublishFlowInnerSchema,
        apps: z.array(z.string()),
        path: z.string().exactOptional(),
        source_path: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        folder: z.string(),
        app: z.object({}),
        apps: z.array(z.string()),
        description: z.string().exactOptional(),
        summary: z.string(),
        path: z.string().exactOptional(),
        source_path: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        folder: z.string(),
        raw: z.string(),
        apps: z.array(z.string()),
        description: z.string().exactOptional(),
        summary: z.string(),
        path: z.string().exactOptional(),
        source_path: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        id: z.coerce.bigint().pipe(z.int64()),
        folder: z.string(),
        recording: z.object({}).exactOptional(),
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
      z.object({
        workspace: z.string(),
        ask_id: z.coerce.bigint().pipe(z.int64()),
        folder: z.string(),
        recording: z.object({}).exactOptional(),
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
      z.object({
        workspace: z.string(),
        flow_id: z.coerce.bigint().pipe(z.int64()),
        folder: z.string(),
        recording: z.object({}).exactOptional(),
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
      z.object({
        workspace: z.string(),
        slug: HubProjectSlugSchema,
        folder: z.string(),
        recording: z.object({}).exactOptional(),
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
      z.object({
        workspace: z.string(),
        folder: z.string(),
        name: z.string(),
        schema: z.object({}).exactOptional(),
        description: z.string().exactOptional(),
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
      z.object({
        workspace: z.string(),
        folder: z.string(),
        resources: z.array(PublishResourceBodySchema),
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
      z.object({
        workspace: z.string(),
        folder: z.string(),
        triggers: z.array(PublishTriggerBodySchema),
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
      z.object({
        workspace: z.string(),
        folder: z.string(),
        migrations: z.array(PublishMigrationBodySchema),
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
      z.object({
        workspace: z.string(),
        slug: z
          .string()
          .regex(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/)
          .min(3)
          .max(50),
        folder: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .exactOptional(),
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
      z.object({
        workspace: z.string(),
        slug: HubProjectSlugSchema,
        folder: z.string(),
        logo: z
          .object({
            b64: z
              .string()
              .meta({ description: 'base64-encoded image bytes (decoded size max 512KB)' }),
            mime: z.enum(['image/png', 'image/svg+xml']),
          })
          .nullable()
          .meta({ description: "the logo to set, or null to clear the project's current logo" }),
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
      z.object({
        workspace: z.string(),
        slug: z
          .string()
          .regex(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/)
          .min(3)
          .max(50),
        folder: z.string(),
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
      z.object({
        workspace: z.string(),
        slug: z
          .string()
          .regex(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/)
          .min(3)
          .max(50),
        folder: z.string(),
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
      z.object({
        workspace: z.string(),
        slug: z
          .string()
          .regex(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/)
          .min(3)
          .max(50),
        folder: z.string(),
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
    .input(z.object({ workspace: z.string() })),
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
    .input(z.object({ workspace: z.string(), folder: z.string() })),
}

import { initTRPC, TRPCError } from '@trpc/server'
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
  AwsAuthResourceTypeSchema,
  AzureArmResourceSchema,
  AzureModeSchema,
  AzureTriggerSchema,
  CaptureConfigSchema,
  CaptureSchema,
  CaptureTriggerKindSchema,
  CiTestResultSchema,
  CompletedJobSchema,
  ContextualVariableSchema,
  ContractWarningSchema,
  CreateTriggerResponseSchema,
  CreateVariableSchema,
  CriticalAlertSchema,
  DataMetricSchema,
  DataTableSchemaSchema,
  DataTableSettingsSchema,
  DataTableTableSchemaSchema,
  DataTableTablesSchema,
  DatatableAclInfoSchema,
  DatatableMigrationSchema,
  DatatableMigrationWithStatusSchema,
  DatatablePermissionsSchema,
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
  DraftItemRefSchema,
  DucklakeSettingsSchema,
  EditErrorHandlerSchema,
  EditFlowSchema,
  EditSuccessHandlerSchema,
  EmailTriggerSchema,
  EmbedTokenResponseSchema,
  ErrorHandlerConfigSchema,
  EvalCaseSchema,
  EvalDatasetSchema,
  EvalExperimentSchema,
  EvalSubjectSchema,
  ExperimentRowSchema,
  ExportableCompletedJobSchema,
  ExportableQueuedJobSchema,
  ExtendedJobsSchema,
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
  GithubRepoEntrySchema,
  GitlabProjectSchema,
  GoogleCalendarEntrySchema,
  GoogleDriveFilesResponseSchema,
  GroupSchema,
  GuestEntrySchema,
  GuestUsageSchema,
  HttpMethodSchema,
  HttpRequestTypeSchema,
  HttpTriggerSchema,
  HubProjectSlugSchema,
  InputSchema,
  InputTransformSchema,
  InstanceAISummarySchema,
  JobSchema,
  JobTriggerKindSchema,
  KafkaTriggerSchema,
  LanguageSchema,
  LargeFileStorageSchema,
  ListableAppSchema,
  ListableRawAppSchema,
  ListableResourceSchema,
  ListableScriptSchema,
  ListableVariableSchema,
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
  NewHttpTriggerSchema,
  NextCloudEventTypeSchema,
  OffboardPreviewSchema,
  OffboardResponseSchema,
  OpenFlowWPathSchema,
  OpenapiHttpRouteFiltersSchema,
  OpenapiSpecFormatSchema,
  OpenapiV3InfoSchema,
  OperatorSettingsSchema,
  PartitionsInRangeSchema,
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
  RoleOverridesSchema,
  RuleBypasserGroupsSchema,
  RuleBypasserUsersSchema,
  RunnableItemSchema,
  RunnableKindSchema,
  RunnableTypeSchema,
  S3ObjectSchema,
  S3ResourceSchema,
  SaveEvalCaseSchema,
  ScalarMetricSchema,
  ScheduleSchema,
  ScheduleWJobsSchema,
  ScorerMeanSchema,
  ScorerSchema,
  ScriptArgsSchema,
  ScriptHistorySchema,
  ScriptLangSchema,
  ScriptModuleSchema,
  ScriptSchema,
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
  TokenResponseSchema,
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
  VariableExpirationHandlerConfigSchema,
  VolumeSchema,
  WebhookFiltersSchema,
  WebsocketHeartbeatSchema,
  WebsocketTriggerInitialMessageSchema,
  WebsocketTriggerSchema,
  WindmillFileMetadataSchema,
  WindmillFilePreviewSchema,
  WindmillLargeFileSchema,
  WorkflowStatusSchema,
  WorkspaceComparisonSchema,
  WorkspaceDefaultScriptsSchema,
  WorkspaceDependenciesSchema,
  WorkspaceDeployUISettingsSchema,
  WorkspaceGitSyncSettingsSchema,
  WorkspaceIntegrationsSchema,
  WorkspaceInviteSchema,
  WorkspaceRolesSchema,
  WorkspaceSchema,
  WorkspaceWebhookEventTypeSchema,
} from '../components'

const t = initTRPC.create()

export const wRouter = t.router({
  getWWorkspaceAuditGetId: t.procedure
    .input(v.object({ workspace: v.string(), id: v.pipe(v.number(), v.integer()) }))
    .output(AuditLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAuditList: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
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
        before_id_timestamp: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        all_workspaces: v.optional(v.boolean()),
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
    .output(v.array(AuditLogSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceTrashList: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        item_kind: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(TrashItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceTrashGetId: t.procedure
    .input(v.object({ workspace: v.string(), id: v.pipe(v.number(), v.integer()) }))
    .output(TrashItemWithDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceTrashRestoreId: t.procedure
    .input(v.object({ workspace: v.string(), id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceTrashDeleteId: t.procedure
    .input(v.object({ workspace: v.string(), id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceTrashEmpty: t.procedure.input(v.object({ workspace: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWWorkspaceUsersGetUsername: t.procedure
    .input(v.object({ workspace: v.string(), username: v.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceUsersUpdateUsername: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersIsOwnerPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceUsersDeleteUsername: t.procedure
    .input(v.object({ workspace: v.string(), username: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersOffboardPreviewUsername: t.procedure
    .input(v.object({ workspace: v.string(), username: v.string() }))
    .output(OffboardPreviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceUsersOffboardUsername: t.procedure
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
        delete_user: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether to also remove the user from the workspace'),
        ),
      }),
    )
    .output(OffboardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceUsersConvertToGroupUsername: t.procedure
    .input(v.object({ workspace: v.string(), username: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetAsSuperadmin: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(WorkspaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesCreateWorkspaceForkBranch: t.procedure
    .input(
      v.pipe(
        v.looseObject({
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
        v.check((input) => ['parent_workspace_id'].every((key) => key in input)),
      ),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesCreateFork: t.procedure
    .input(
      v.pipe(
        v.looseObject({
          workspace: v.string(),
          background: v.optional(v.boolean()),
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
        v.check((input) => ['parent_workspace_id'].every((key) => key in input)),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesForkCreationStatusCreationId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesAttachDevWorkspace: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDetachDevWorkspace: t.procedure
    .input(v.object({ workspace: v.string(), dev_workspace_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetDevWorkspace: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersWhoami: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGithubAppToken: t.procedure
    .input(v.object({ workspace: v.string(), job_token: v.string() }))
    .output(v.object({ token: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGithubAppRepoArchivePath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string(), ref: v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGithubAppInstallFromWorkspace: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceGithubAppInstallationInstallationId: t.procedure
    .input(
      v.object({
        workspace: v.string(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGithubAppExportInstallationId: t.procedure
    .input(v.object({ workspace: v.string(), installationId: v.pipe(v.number(), v.integer()) }))
    .output(v.partial(v.object({ jwt_token: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGithubAppImport: t.procedure
    .input(v.object({ workspace: v.string(), jwt_token: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGitSyncGitlabProjects: t.procedure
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
    .output(v.array(GitlabProjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGitSyncCredentialOrigin: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(
      v.partial(
        v.object({ origin: v.picklist(['held', 'borrowed']), provider: v.literal('gitlab') }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGitSyncCredential: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGithubAppGhesInstallationCallback: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesInviteUser: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesAddUser: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesCreateServiceAccount: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceUsersImpersonateServiceAccount: t.procedure
    .input(v.object({ workspace: v.string(), username: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceUsersExitImpersonation: t.procedure
    .input(v.object({ workspace: v.string(), token: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDeleteInvite: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        email: v.string(),
        is_admin: v.boolean(),
        operator: v.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesArchive: t.procedure
    .input(v.object({ workspace: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesLeave: t.procedure
    .input(v.object({ workspace: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetWorkspaceName: t.procedure
    .input(v.object({ workspace: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesChangeWorkspaceName: t.procedure
    .input(
      v.pipe(
        v.looseObject({ workspace: v.string(), new_name: v.optional(v.string()) }),
        v.check((input) => ['username'].every((key) => key in input)),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesChangeWorkspaceId: t.procedure
    .input(
      v.pipe(
        v.looseObject({
          workspace: v.string(),
          new_id: v.optional(v.string()),
          new_name: v.optional(v.string()),
        }),
        v.check((input) => ['username'].every((key) => key in input)),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesChangeWorkspaceColor: t.procedure
    .input(v.object({ workspace: v.string(), color: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersWhoisUsername: t.procedure
    .input(v.object({ workspace: v.string(), username: v.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesOperatorSettings: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesRoles: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(WorkspaceRolesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesRoleOverrides: t.procedure
    .input(v.object({ workspace: v.string(), body: RoleOverridesSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesCompareTargetWorkspaceId: t.procedure
    .input(v.object({ workspace: v.string(), target_workspace_id: v.string() }))
    .output(WorkspaceComparisonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesSeedFullDiffTargetWorkspaceId: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesResetDiffTallyForkWorkspaceId: t.procedure
    .input(v.object({ workspace: v.string(), fork_workspace_id: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesListPendingInvites: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.array(WorkspaceInviteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetPublicSettings: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetSettings: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetDeployTo: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.partial(v.object({ deploy_to: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceRemoteDeployTarget: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(RemoteDeployStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceRemoteDeployTarget: t.procedure
    .input(v.object({ workspace: v.string(), target: v.optional(RemoteDeployTargetSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceRemoteDeployConnect: t.procedure
    .input(v.object({ workspace: v.string(), token: v.string(), target: RemoteDeployTargetSchema }))
    .output(RemoteDeployConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceRemoteDeployDisconnect: t.procedure
    .input(v.object({ workspace: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesIsPremium: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesBillableSeats: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesPremiumInfo: t.procedure
    .input(v.object({ workspace: v.string(), skip_subscription_fetch: v.optional(v.boolean()) }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesThresholdAlert: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesThresholdAlert: t.procedure
    .input(v.object({ workspace: v.string(), threshold_alert_amount: v.optional(v.number()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesRebuildDependencyMap: t.procedure
    .input(v.object({ workspace: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetDependentsImportedPath: t.procedure
    .input(v.object({ workspace: v.string(), imported_path: v.string() }))
    .output(v.array(DependencyDependentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetImportsImporterPath: t.procedure
    .input(v.object({ workspace: v.string(), importer_path: v.string() }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesGetDependentsAmounts: t.procedure
    .input(v.object({ workspace: v.string(), body: v.array(v.string()) }))
    .output(v.array(DependentsAmountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetDependencyMap: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.array(DependencyMapSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditSlackCommand: t.procedure
    .input(v.object({ workspace: v.string(), slack_command_script: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesSlackOauthConfig: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesSlackOauthConfig: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        slack_oauth_client_id: v.string(),
        slack_oauth_client_secret: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceWorkspacesSlackOauthConfig: t.procedure
    .input(v.object({ workspace: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesSlackSigningSecret: t.procedure
    .input(
      v.object({ workspace: v.string(), slack_signing_secret: v.optional(v.nullable(v.string())) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditTeamsCommand: t.procedure
    .input(v.object({ workspace: v.string(), slack_command_script: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesAvailableTeamsIds: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesAvailableTeamsChannels: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesConnectTeams: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        team_id: v.optional(v.string()),
        team_name: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesConnectSlack: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesRunSlackMessageTestJob: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        hub_script_path: v.optional(v.string()),
        channel: v.optional(v.string()),
        test_msg: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ job_uuid: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesRunTeamsMessageTestJob: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        hub_script_path: v.optional(v.string()),
        channel: v.optional(v.string()),
        test_msg: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ job_uuid: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditAutoInvite: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditInstanceGroups: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        groups: v.optional(v.array(v.string())),
        roles: v.optional(v.record(v.string(), v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditWebhook: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditCopilotConfig: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesSettingsDocument: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        secrets: v.optional(v.picklist(['redacted', 'encrypted'])),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesSettingsDocument: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetCopilotSettingsState: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(
      v.object({
        has_instance_ai_config: v.boolean(),
        uses_instance_ai_config: v.boolean(),
        instance_ai_summary: v.optional(InstanceAISummarySchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetCopilotInfo: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(AIConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditErrorHandler: t.procedure
    .input(v.object({ workspace: v.string(), body: EditErrorHandlerSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditVariableExpirationHandler: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditSuccessHandler: t.procedure
    .input(v.object({ workspace: v.string(), body: EditSuccessHandlerSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditLargeFileStorageConfig: t.procedure
    .input(
      v.object({ workspace: v.string(), large_file_storage: v.optional(LargeFileStorageSchema) }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditDbtWarehouses: t.procedure
    .input(v.object({ workspace: v.string(), dbt_warehouses: v.optional(DbtWarehousesSchema) }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDbtRunProgress: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        body: v.array(
          v.object({
            asset_path: v.string(),
            status: v.string(),
            row_count: v.optional(v.pipe(v.number(), v.integer())),
            error: v.optional(v.string()),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceDbtWarehouseName: t.procedure
    .input(v.object({ workspace: v.string(), name: v.string() }))
    .output(DbtWarehouseConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceDbtWarehouseExistsName: t.procedure
    .input(v.object({ workspace: v.string(), name: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesListDucklakes: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceDataMetricsList: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        table: v.optional(v.string()),
        path_prefix: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesListDatatables: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesDatatablePermissionsDatatableName: t.procedure
    .input(v.object({ workspace: v.string(), datatable_name: v.string() }))
    .output(DatatablePermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDatatablePermissionsDatatableName: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesDatatableAclDatatableName: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        datatable_name: v.string(),
        kind: v.picklist(['database', 'schema', 'table']),
        schema: v.optional(v.string()),
        table: v.optional(v.string()),
      }),
    )
    .output(DatatableAclInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDatatableAclDatatableNamePlan: t.procedure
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
    .output(AclPlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDatatableAclDatatableNameApply: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesDatatableUsableRolesDatatableName: t.procedure
    .input(v.object({ workspace: v.string(), datatable_name: v.string() }))
    .output(
      v.object({ permissioned: v.boolean(), roles: v.array(v.string()), default_role: v.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesListDatatableSchemas: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.array(DataTableSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesTestDatatableConnectionDatatableName: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesListDatatableTables: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        datatable_name: v.optional(v.string()),
        role_for: v.optional(v.string()),
        role: v.optional(v.string()),
      }),
    )
    .output(v.array(DataTableTablesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetDatatableTableSchema: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        datatable_name: v.string(),
        schema_name: v.string(),
        table_name: v.string(),
        role: v.optional(v.string()),
      }),
    )
    .output(DataTableTableSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditDucklakeConfig: t.procedure
    .input(v.object({ workspace: v.string(), settings: DucklakeSettingsSchema }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditDatatableConfig: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesRunDatatableMigrationsDatatableName: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        datatable_name: v.string(),
        up_to: v.optional(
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
        only: v.optional(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesRollbackDatatableMigrationsDatatableName: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        datatable_name: v.string(),
        only: v.optional(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesListDatatableMigrations: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.array(DatatableMigrationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesDatatableMigrationsStatusDatatableName: t.procedure
    .input(v.object({ workspace: v.string(), datatable_name: v.string() }))
    .output(
      v.object({
        enabled: v.boolean(),
        migrations: v.array(DatatableMigrationWithStatusSchema),
        error: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEnableDatatableMigrationsDatatableName: t.procedure
    .input(v.object({ workspace: v.string(), datatable_name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDisableDatatableMigrationsDatatableName: t.procedure
    .input(v.object({ workspace: v.string(), datatable_name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesCreateDatatableMigrationDatatableName: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        datatable_name: v.string(),
        name: v.string(),
        code_up: v.string(),
        code_down: v.optional(v.string()),
      }),
    )
    .output(DatatableMigrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceWorkspacesDeleteDatatableMigrationDatatableNameTimestamp: t.procedure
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesUpsertDatatableMigrationDatatableName: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesGenerateInitialDatatableMigrationDatatableName: t.procedure
    .input(v.object({ workspace: v.string(), datatable_name: v.string() }))
    .output(DatatableMigrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesCreatePgDatabase: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDropForkedDatatableDatabases: t.procedure
    .input(v.object({ workspace: v.string(), datatable_names: v.array(v.string()) }))
    .output(v.array(v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDropForkedDucklakeNamespaces: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.array(v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesImportPgDatabase: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesExportPgSchema: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        source: v.pipe(
          v.string(),
          v.description("Source database: 'datatable://name' or '$res:path'"),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesGetDatatableFullSchema: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGitSyncEnabled: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGitSyncDeployMode: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditGitSyncConfig: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        git_sync_settings: v.optional(WorkspaceGitSyncSettingsSchema),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditGitSyncRepository: t.procedure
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
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceWorkspacesDeleteGitSyncRepository: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        git_repo_resource_path: v.pipe(
          v.string(),
          v.description('The resource path of the git repository to delete'),
        ),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditDeployUiConfig: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        deploy_ui_settings: v.optional(WorkspaceDeployUISettingsSchema),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditDefaultApp: t.procedure
    .input(v.object({ workspace: v.string(), default_app_path: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditAddAdminsAndDevelopersToForks: t.procedure
    .input(v.object({ workspace: v.string(), add_admins_and_developers_to_forks: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditGuestJwtKey: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGuestUsage: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(GuestUsageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesDefaultScripts: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(WorkspaceDefaultScriptsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDefaultScripts: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        order: v.optional(v.array(v.string())),
        hidden: v.optional(v.array(v.string())),
        default_script_content: v.optional(v.record(v.string(), v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesSetEnvironmentVariable: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesEncryptionKey: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.object({ key: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEncryptionKey: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        new_key: v.string(),
        skip_reencrypt: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesDefaultApp: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.partial(v.object({ default_app_path: v.string(), default_app_raw: v.boolean() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesUsage: t.procedure.input(v.object({ workspace: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWWorkspaceWorkspacesUsedTriggers: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersList: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersListAddable: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        search: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(v.object({ email: v.string(), username: v.optional(v.string()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersListUsage: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.array(UserUsageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersListUsernames: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersUsernameToEmailUsername: t.procedure
    .input(v.object({ workspace: v.string(), username: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOidcTokenAudience: t.procedure
    .input(
      v.object({ workspace: v.string(), audience: v.string(), expires_in: v.optional(v.number()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceVariablesCreate: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        already_encrypted: v.optional(v.boolean()),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceVariablesEncrypt: t.procedure
    .input(v.object({ workspace: v.string(), body: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceVariablesExternalSecretPrefixes: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceVariablesDeletePath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceVariablesDeleteBulk: t.procedure
    .input(v.object({ workspace: v.string(), paths: v.array(v.string()) }))
    .output(v.array(v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceVariablesUpdatePath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        already_encrypted: v.optional(v.boolean()),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceVariablesGetPath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        decrypt_secret: v.optional(v.boolean()),
        include_encrypted: v.optional(v.boolean()),
        get_draft: v.optional(v.boolean()),
      }),
    )
    .output(v.intersect([ListableVariableSchema, UserDraftOverlaySchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceVariablesGetValuePath: t.procedure
    .input(
      v.object({ workspace: v.string(), path: v.string(), allow_cache: v.optional(v.boolean()) }),
    )
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceVariablesExistsPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceVariablesList: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        path_start: v.optional(v.string()),
        path: v.optional(v.string()),
        description: v.optional(v.string()),
        value: v.optional(v.string()),
        broad_filter: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        label: v.optional(v.string()),
        include_draft_only: v.optional(v.boolean()),
      }),
    )
    .output(v.array(ListableVariableSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceVariablesListContextual: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.array(ContextualVariableSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetSecondaryStorageNames: t.procedure
    .input(v.object({ workspace: v.string(), include_default: v.optional(v.boolean(), false) }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesCriticalAlerts: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1),
          v.description('The page number to retrieve (minimum value is 1)'),
        ),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 10),
          v.description('Number of alerts per page (maximum is 100)'),
        ),
        acknowledged: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesCriticalAlertsIdAcknowledge: t.procedure
    .input(v.object({ workspace: v.string(), id: v.pipe(v.number(), v.integer()) }))
    .output(v.pipe(v.string(), v.metadata({ examples: ['Critical alert acknowledged'] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesCriticalAlertsAcknowledgeAll: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(
      v.pipe(
        v.string(),
        v.metadata({ examples: ['All unacknowledged critical alerts acknowledged'] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesCriticalAlertsMute: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesProtectionRules: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.array(ProtectionRulesetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesProtectionRules: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesPasswordLoginMembers: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(
      v.array(v.object({ username: v.string(), email: v.string(), groups: v.array(v.string()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesProtectionRulesRuleName: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceWorkspacesProtectionRulesRuleName: t.procedure
    .input(v.object({ workspace: v.string(), rule_name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceDeploymentRequestEligibleDeployers: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.array(DeploymentRequestEligibleDeployerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceDeploymentRequestOpen: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.nullable(DeploymentRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDeploymentRequest: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        assignees: v.pipe(
          v.array(v.string()),
          v.description('Usernames in the parent workspace. Must be admin or wm_deployers.'),
        ),
      }),
    )
    .output(DeploymentRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDeploymentRequestIdCancel: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDeploymentRequestIdCloseMerged: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDeploymentRequestIdComment: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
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
    .output(DeploymentRequestCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesLogFeatureUsage: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesCloudQuotas: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesPruneVersions: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        resource_type: v.picklist(['scripts', 'flows', 'apps', 'resources']),
      }),
    )
    .output(v.object({ pruned: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesListWsSpecific: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.array(v.object({ item_kind: v.string(), path: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesListWsSpecificVersions: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        kind: v.picklist(['resource', 'variable']),
        path: v.string(),
      }),
    )
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesSetWsSpecific: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        item_kind: v.picklist(['resource', 'variable']),
        path: v.string(),
        value: v.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesPublicAppRateLimit: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOauthConnectSlackCallback: t.procedure
    .input(v.object({ workspace: v.string(), code: v.string(), state: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOauthCreateAccount: t.procedure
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
        grant_type: v.optional(v.string(), 'authorization_code'),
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
        variable: v.optional(
          v.pipe(
            CreateVariableSchema,
            v.description(
              "The variable holding this account's access token. It is created with the account, in one transaction and with the same checks as createVariable, and linked to it so it refreshes through it.",
            ),
          ),
        ),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOauthConnectClientCredentialsClient: t.procedure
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
    .output(TokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOauthRefreshTokenId: t.procedure
    .input(
      v.object({ workspace: v.string(), id: v.pipe(v.number(), v.integer()), path: v.string() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOauthDisconnectId: t.procedure
    .input(v.object({ workspace: v.string(), id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOauthDisconnectSlack: t.procedure
    .input(v.object({ workspace: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOauthDisconnectTeams: t.procedure
    .input(v.object({ workspace: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesCreate: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        update_if_exists: v.optional(v.boolean()),
        skip_ci_tests: v.optional(v.boolean()),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceResourcesDeletePath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceResourcesDeleteBulk: t.procedure
    .input(v.object({ workspace: v.string(), paths: v.array(v.string()) }))
    .output(v.array(v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesUpdatePath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        skip_ci_tests: v.optional(v.boolean()),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesUpdateValuePath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string(), value: v.optional(v.any()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesHistoryPPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.object({ versions: v.array(ResourceVersionSchema), versioned: v.boolean() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceResourcesHistoryPPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesHistoryVId: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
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
    )
    .output(
      v.intersect([
        ResourceVersionSchema,
        v.object({ value: v.optional(v.any()), missing_references: v.array(v.string()) }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesHistoryRestoreVId: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesGetPath: t.procedure
    .input(
      v.object({ workspace: v.string(), path: v.string(), get_draft: v.optional(v.boolean()) }),
    )
    .output(v.intersect([ListableResourceSchema, UserDraftOverlaySchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesGetValueInterpolatedPath: t.procedure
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
        allow_cache: v.optional(v.boolean()),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesGetValuePath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesGitCommitHashPath: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesExistsPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesList: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        resource_type: v.optional(v.string()),
        resource_type_exclude: v.optional(v.string()),
        path_start: v.optional(v.string()),
        path: v.optional(v.string()),
        description: v.optional(v.string()),
        value: v.optional(v.string()),
        broad_filter: v.optional(v.string()),
        label: v.optional(v.string()),
        include_draft_only: v.optional(v.boolean()),
        starred_only: v.optional(v.boolean()),
      }),
    )
    .output(v.array(ListableResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesListSearch: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesMcpToolsPath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesMcpCallToolPath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesListNamesName: t.procedure
    .input(v.object({ workspace: v.string(), name: v.string() }))
    .output(v.array(v.object({ name: v.string(), path: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesTypeCreate: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesFileResourceTypeToFileExtMap: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(
      v.record(
        v.string(),
        v.partial(v.object({ format_extension: v.nullable(v.string()), is_fileset: v.boolean() })),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceResourcesTypeDeletePath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesTypeUpdatePath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesTypeGetPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(ResourceTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesTypeExistsPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesTypeList: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.array(ResourceTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesTypeListnames: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesTypeResourceCounts: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(
      v.array(v.object({ resource_type: v.string(), count: v.pipe(v.number(), v.integer()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesTypeHubInfo: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesTypeHubPickName: t.procedure
    .input(v.object({ workspace: v.string(), name: v.string() }))
    .output(v.object({ success: v.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNpmProxyConfig: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.object({ registry_configured: v.boolean() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNpmProxyMetadataPackage: t.procedure
    .input(v.object({ workspace: v.string(), package: v.string() }))
    .output(
      v.partial(
        v.object({ tags: v.record(v.string(), v.string()), versions: v.array(v.string()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNpmProxyResolvePackage: t.procedure
    .input(v.object({ workspace: v.string(), package: v.string(), tag: v.optional(v.string()) }))
    .output(v.partial(v.object({ version: v.nullable(v.string()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNpmProxyFiletreePackageVersion: t.procedure
    .input(v.object({ workspace: v.string(), package: v.string(), version: v.string() }))
    .output(
      v.partial(
        v.object({
          default: v.string(),
          files: v.array(v.partial(v.object({ name: v.string() }))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNpmProxyFilePackageVersionFilepath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        package: v.string(),
        version: v.string(),
        filepath: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNpmProxyTarballPackageVersion: t.procedure
    .input(v.object({ workspace: v.string(), package: v.string(), version: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceEmbeddingsQueryResourceTypes: t.procedure
    .input(v.object({ workspace: v.string(), text: v.string(), limit: v.optional(v.number()) }))
    .output(v.array(v.object({ name: v.string(), score: v.number(), schema: v.optional(v.any()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsListSearch: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.array(v.object({ path: v.string(), content: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsList: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        order_desc: v.optional(v.boolean()),
        created_by: v.optional(v.string()),
        path_start: v.optional(v.string()),
        path_exact: v.optional(v.string()),
        first_parent_hash: v.optional(v.string()),
        last_parent_hash: v.optional(v.string()),
        parent_hash: v.optional(v.string()),
        show_archived: v.optional(v.boolean()),
        include_without_main: v.optional(v.boolean()),
        include_draft_only: v.optional(v.boolean()),
        is_template: v.optional(v.boolean()),
        kinds: v.optional(v.string()),
        starred_only: v.optional(v.boolean()),
        with_deployment_msg: v.optional(v.boolean()),
        languages: v.optional(v.string()),
        without_description: v.optional(v.boolean()),
        dedicated_worker: v.optional(v.boolean()),
        label: v.optional(v.string()),
      }),
    )
    .output(v.array(ListableScriptSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsListPaths: t.procedure
    .input(v.object({ workspace: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceDraftsList: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        all_users: v.optional(v.boolean()),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceDraftsGetKindPath: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceDraftsGetOwnKindPath: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDraftsUpdateKindPath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDraftsDeleteForUserKindPath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        kind: UserDraftItemKindSchema,
        path: v.string(),
        username: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDraftsMoveKindPath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        kind: v.picklist(['script', 'flow', 'app', 'raw_app']),
        path: v.string(),
        new_path: v.string(),
        summary: v.optional(v.pipe(v.string(), v.description("Also restate the draft's summary."))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDraftsTransfer: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDraftsMigrateLegacyKindPath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsCreate: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        skip_ci_tests: v.optional(v.boolean()),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsUpdatePath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        skip_ci_tests: v.optional(v.boolean()),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsToggleWorkspaceErrorHandlerPPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string(), muted: v.optional(v.boolean()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkersCustomTags: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspaceDependenciesCreate: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspaceDependenciesArchiveLanguage: t.procedure
    .input(
      v.object({ workspace: v.string(), language: ScriptLangSchema, name: v.optional(v.string()) }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspaceDependenciesDeleteLanguage: t.procedure
    .input(
      v.object({ workspace: v.string(), language: ScriptLangSchema, name: v.optional(v.string()) }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspaceDependenciesList: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.array(WorkspaceDependenciesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspaceDependenciesGetLatestLanguage: t.procedure
    .input(
      v.object({ workspace: v.string(), language: ScriptLangSchema, name: v.optional(v.string()) }),
    )
    .output(WorkspaceDependenciesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsArchivePPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsArchiveHHash: t.procedure
    .input(v.object({ workspace: v.string(), hash: v.string() }))
    .output(ScriptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsDeleteHHash: t.procedure
    .input(v.object({ workspace: v.string(), hash: v.string() }))
    .output(ScriptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsDeletePPath: t.procedure
    .input(
      v.object({ workspace: v.string(), path: v.string(), keep_captures: v.optional(v.boolean()) }),
    )
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceScriptsDeleteBulk: t.procedure
    .input(v.object({ workspace: v.string(), paths: v.array(v.string()) }))
    .output(v.array(v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsGetPPath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        with_starred_info: v.optional(v.boolean()),
        get_draft: v.optional(v.boolean()),
      }),
    )
    .output(v.intersect([ScriptSchema, UserDraftOverlaySchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsGetTriggersCountPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(TriggersCountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsListTokensPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.array(TruncatedTokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsHistoryPPath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(ScriptHistorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsListPathsFromWorkspaceRunnablePath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsGetLatestVersionPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(ScriptHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsHistoryUpdateHHashPPath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        hash: v.string(),
        path: v.string(),
        deployment_msg: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsListDedicatedWithDeps: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsRawPPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsExistsPPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsGetHHash: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        hash: v.string(),
        with_starred_info: v.optional(v.boolean()),
        authed: v.optional(v.boolean()),
      }),
    )
    .output(ScriptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsRawHPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsDeploymentStatusHHash: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsCiTestResultsKindPath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        kind: v.picklist(['script', 'flow', 'resource']),
        path: v.string(),
      }),
    )
    .output(v.array(CiTestResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsCiTestResultsBatch: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        items: v.array(
          v.object({ path: v.string(), kind: v.picklist(['script', 'flow', 'resource']) }),
        ),
      }),
    )
    .output(v.record(v.string(), v.array(CiTestResultSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsTriggerCiTestsBatch: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsCheckSchemaContracts: t.procedure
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
    .output(v.object({ warnings: v.array(ContractWarningSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsRawTempStore: t.procedure
    .input(v.object({ workspace: v.string(), body: v.string() }))
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsRawTempDiff: t.procedure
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
    .output(v.array(v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsListSelectedJobGroups: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        body: v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunPPath: t.procedure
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
        scheduled_in_secs: v.optional(v.pipe(v.number(), v.integer())),
        skip_preprocessor: v.optional(v.boolean()),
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
        invisible_to_owner: v.optional(v.boolean()),
        body: ScriptArgsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRunWaitResultPPath: t.procedure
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
        skip_preprocessor: v.optional(v.boolean()),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunWaitResultPPath: t.procedure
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
        skip_preprocessor: v.optional(v.boolean()),
        body: ScriptArgsSchema,
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunWaitResultFPath: t.procedure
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
        skip_preprocessor: v.optional(v.boolean()),
        memory_id: v.optional(v.string()),
        take_over: v.optional(v.boolean()),
        body: ScriptArgsSchema,
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRunWaitResultFvVersion: t.procedure
    .input(
      v.object({
        workspace: v.string(),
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
        skip_preprocessor: v.optional(v.boolean()),
        memory_id: v.optional(v.string()),
        take_over: v.optional(v.boolean()),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunWaitResultFvVersion: t.procedure
    .input(
      v.object({
        workspace: v.string(),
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
        skip_preprocessor: v.optional(v.boolean()),
        memory_id: v.optional(v.string()),
        take_over: v.optional(v.boolean()),
        body: ScriptArgsSchema,
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRunAndStreamFPath: t.procedure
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
        skip_preprocessor: v.optional(v.boolean()),
        memory_id: v.optional(v.string()),
        take_over: v.optional(v.boolean()),
        poll_delay_ms: v.optional(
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunAndStreamFPath: t.procedure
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
        skip_preprocessor: v.optional(v.boolean()),
        memory_id: v.optional(v.string()),
        take_over: v.optional(v.boolean()),
        poll_delay_ms: v.optional(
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
        body: ScriptArgsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRunAndStreamFvVersion: t.procedure
    .input(
      v.object({
        workspace: v.string(),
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
        skip_preprocessor: v.optional(v.boolean()),
        memory_id: v.optional(v.string()),
        take_over: v.optional(v.boolean()),
        poll_delay_ms: v.optional(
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunAndStreamFvVersion: t.procedure
    .input(
      v.object({
        workspace: v.string(),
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
        skip_preprocessor: v.optional(v.boolean()),
        memory_id: v.optional(v.string()),
        take_over: v.optional(v.boolean()),
        poll_delay_ms: v.optional(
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
        body: ScriptArgsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRunAndStreamPPath: t.procedure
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
        skip_preprocessor: v.optional(v.boolean()),
        poll_delay_ms: v.optional(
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunAndStreamPPath: t.procedure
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
        skip_preprocessor: v.optional(v.boolean()),
        poll_delay_ms: v.optional(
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
        body: ScriptArgsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRunAndStreamHHash: t.procedure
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
        skip_preprocessor: v.optional(v.boolean()),
        poll_delay_ms: v.optional(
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunAndStreamHHash: t.procedure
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
        skip_preprocessor: v.optional(v.boolean()),
        poll_delay_ms: v.optional(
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
        body: ScriptArgsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsResultByIdFlowJobIdNodeId: t.procedure
    .input(v.object({ workspace: v.string(), flow_job_id: v.string(), node_id: v.string() }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsFlowNestedApprovalsJobId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsFlowApprovalStepDetailJobIdStepId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsApprovalsWaiting: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsJobViewTokenId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsJobPublicViewTokenId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsListPaths: t.procedure.input(v.object({ workspace: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWWorkspaceFlowsListSearch: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.array(v.object({ path: v.string(), value: v.any() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceRunnablesList: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        order_by: v.optional(v.picklist(['updated', 'name'])),
        order_desc: v.optional(v.boolean()),
        kinds: v.optional(v.string()),
        show_archived: v.optional(v.boolean()),
        include_without_main: v.optional(v.boolean()),
        path_start: v.optional(v.string()),
        paths: v.optional(v.string()),
        label: v.optional(v.string()),
        search: v.optional(v.string()),
        search_any_order: v.optional(v.boolean()),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        cursor: v.optional(v.string()),
        include_draft_only: v.optional(v.boolean()),
      }),
    )
    .output(v.object({ items: v.array(RunnableItemSchema), next_cursor: v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceRunnablesCounts: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        kinds: v.optional(v.string()),
        include_without_main: v.optional(v.boolean()),
        include_draft_only: v.optional(v.boolean()),
      }),
    )
    .output(
      v.object({
        counts: v.pipe(
          v.record(v.string(), v.pipe(v.number(), v.integer())),
          v.description('owner prefix (f/<folder> or u/<user>) to count'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsList: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        order_desc: v.optional(v.boolean()),
        created_by: v.optional(v.string()),
        path_start: v.optional(v.string()),
        path_exact: v.optional(v.string()),
        show_archived: v.optional(v.boolean()),
        starred_only: v.optional(v.boolean()),
        include_draft_only: v.optional(v.boolean()),
        with_deployment_msg: v.optional(v.boolean()),
        without_description: v.optional(v.boolean()),
        dedicated_worker: v.optional(v.boolean()),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsHistoryPPath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(FlowVersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsGetLatestVersionPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(FlowVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsListPathsFromWorkspaceRunnableRunnableKindPath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        runnable_kind: v.picklist(['script', 'flow']),
        path: v.string(),
        match_path_start: v.optional(v.boolean()),
      }),
    )
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsListPathsLinkingAgentPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsGetVVersion: t.procedure
    .input(v.object({ workspace: v.string(), version: v.number() }))
    .output(FlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFlowsHistoryUpdateVVersion: t.procedure
    .input(v.object({ workspace: v.string(), version: v.number(), deployment_msg: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsGetPath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        with_starred_info: v.optional(v.boolean()),
        get_draft: v.optional(v.boolean()),
      }),
    )
    .output(v.intersect([FlowSchema, UserDraftOverlaySchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsDeploymentStatusPPath: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsGetTriggersCountPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(TriggersCountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsListTokensPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.array(TruncatedTokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFlowsToggleWorkspaceErrorHandlerPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string(), muted: v.optional(v.boolean()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsExistsPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFlowsCreate: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        skip_ci_tests: v.optional(v.boolean()),
        body: v.intersect([
          OpenFlowWPathSchema,
          v.partial(
            v.object({
              deployment_message: v.string(),
              skip_draft_deletion: v.pipe(
                v.boolean(),
                v.description(
                  'When true (set by the CLI / git sync), deploying this flow does not delete an existing user draft at the same path.',
                ),
              ),
            }),
          ),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFlowsUpdatePath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        skip_ci_tests: v.optional(v.boolean()),
        body: v.intersect([
          EditFlowSchema,
          v.partial(
            v.object({
              deployment_message: v.string(),
              skip_draft_deletion: v.pipe(
                v.boolean(),
                v.description(
                  'When true (set by the CLI / git sync), deploying this flow does not delete an existing user draft at the same path.',
                ),
              ),
            }),
          ),
        ]),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFlowsArchivePath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string(), archived: v.optional(v.boolean()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceFlowsDeletePath: t.procedure
    .input(
      v.object({ workspace: v.string(), path: v.string(), keep_captures: v.optional(v.boolean()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowConversationsList: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        flow_path: v.optional(v.string()),
        kind: v.optional(v.picklist(['test', 'deployed', 'all'])),
        mine: v.optional(v.boolean()),
      }),
    )
    .output(v.array(FlowConversationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSlackAgentsChannels: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.array(SlackAgentChannelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSlackAgentsAvailableChannels: t.procedure
    .input(v.object({ workspace: v.string(), cursor: v.optional(v.string()) }))
    .output(
      v.object({
        channels: v.array(v.object({ id: v.string(), name: v.string() })),
        next_cursor: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSlackAgentsStatus: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSlackAgentsAgentChannelsPath: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSlackAgentsAgentChannelsPath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceSlackAgentsAgentChannelsPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string(), channel_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFlowConversationsUpdateConversationId: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceFlowConversationsDeleteConversationId: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowConversationsConversationIdMessages: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        conversation_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        after_seq: v.optional(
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
      }),
    )
    .output(v.array(FlowConversationMessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiComplete: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        system: v.string(),
        user: v.string(),
        model: v.optional(
          v.pipe(
            AIProviderModelSchema,
            v.description(
              "defaults to the AI config's default model. Must be enabled in the AI settings, or be the default, metadata or code-completion model.\n",
            ),
          ),
        ),
        max_tokens: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.object({ text: v.string(), model: AIProviderModelSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiWebSearch: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiWebFetch: t.procedure
    .input(v.object({ workspace: v.string(), url: v.string() }))
    .output(
      v.object({
        url: v.string(),
        title: v.optional(v.string()),
        content: v.string(),
        truncated: v.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsDatasetsList: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.array(EvalDatasetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiEvalsDatasetsCreate: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsDatasetsGetPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(EvalDatasetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiEvalsDatasetsUpdatePath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiEvalsDatasetsDeletePath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsCasesListPath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.object({ cases: v.array(EvalCaseSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsSubjectState: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsRunPayload: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsScorerDefaults: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(
      v.object({
        judge_prompt: v.pipe(
          v.string(),
          v.description('The system prompt a judge agent is created with.'),
        ),
        script_template: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsScorersRecent: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiEvalsExperimentsRun: t.procedure
    .input(v.object({ workspace: v.string(), dataset: v.string(), subject: EvalSubjectSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiEvalsExperimentsCollect: t.procedure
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
    .output(v.pipe(v.number(), v.integer()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsExperimentsListAll: t.procedure
    .input(v.object({ workspace: v.string(), subject_path: v.optional(v.string()) }))
    .output(v.array(EvalExperimentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsExperimentsResultsPath: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePathAutocompleteListPaths: t.procedure
    .input(v.object({ workspace: v.string(), force: v.optional(v.boolean()) }))
    .output(v.object({ paths: v.array(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceRawAppsList: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        order_desc: v.optional(v.boolean()),
        created_by: v.optional(v.string()),
        path_start: v.optional(v.string()),
        path_exact: v.optional(v.string()),
        starred_only: v.optional(v.boolean()),
        label: v.optional(v.string()),
        include_draft_only: v.optional(v.boolean()),
      }),
    )
    .output(v.array(ListableRawAppSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSharedUiGet: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSharedUiList: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSharedUiVersion: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWWorkspaceSharedUi: t.procedure
    .input(v.object({ workspace: v.string(), files: v.record(v.string(), v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiUsage: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        days: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365))),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiUsage: t.procedure
    .input(v.object({ workspace: v.string(), events: v.array(AITokenUsageEventSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiSessionToolsName: t.procedure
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
    .output(v.object({ text: v.string(), is_error: v.boolean(), effects: v.array(v.any()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiSessionToolsSecretRequestOpen: t.procedure
    .input(v.object({ workspace: v.string(), token: v.string() }))
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiSessionsList: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiSessionsPull: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiSessionsPush: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiSharedArtifactsShare: t.procedure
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
    .output(SharedAiArtifactInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiSharedArtifactsStatus: t.procedure
    .input(v.object({ workspace: v.string(), artifact_id: v.string() }))
    .output(
      v.object({
        retention_secs: v.pipe(v.number(), v.integer()),
        share: v.optional(SharedAiArtifactInfoSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiSharedArtifactsList: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.array(SharedAiArtifactInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiSharedArtifactsGetId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceAiSharedArtifactsDeleteId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiSharedSessionsShare: t.procedure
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
    .output(SharedAiSessionInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiSharedSessionsStatus: t.procedure
    .input(v.object({ workspace: v.string(), session_id: v.string() }))
    .output(v.partial(v.object({ share: SharedAiSessionInfoSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiSharedSessionsList: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiSharedSessionsSetPublicId: t.procedure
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
    .output(SharedAiSessionInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiUSharedSessionsGetId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceAiSharedSessionsOpenedId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceAiSharedSessionsDeleteId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsGetDataVSecretWithExtension: t.procedure
    .input(v.object({ workspace: v.string(), secretWithExtension: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsListSearch: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.array(v.object({ path: v.string(), value: v.any() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsList: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        order_desc: v.optional(v.boolean()),
        created_by: v.optional(v.string()),
        path_start: v.optional(v.string()),
        path_exact: v.optional(v.string()),
        starred_only: v.optional(v.boolean()),
        include_draft_only: v.optional(v.boolean()),
        with_deployment_msg: v.optional(v.boolean()),
        label: v.optional(v.string()),
      }),
    )
    .output(v.array(ListableAppSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsCreate: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsCreateRaw: t.procedure
    .input(v.object({ workspace: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsExistsPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsGetPPath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        with_starred_info: v.optional(v.boolean()),
        get_draft: v.optional(v.boolean()),
        raw_app: v.optional(v.boolean()),
      }),
    )
    .output(v.intersect([AppWithLastVersionSchema, UserDraftOverlaySchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsPreviewSdkToken: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsEmbedTokenPPath: t.procedure
    .input(
      v.object({ workspace: v.string(), path: v.string(), sdk_consent: v.optional(v.boolean()) }),
    )
    .output(EmbedTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsGetLitePath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(AppWithLastVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsHistoryPPath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(AppHistorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsGetLatestVersionPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(AppHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsListPathsFromWorkspaceRunnableRunnableKindPath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        runnable_kind: v.picklist(['script', 'flow']),
        path: v.string(),
      }),
    )
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsHistoryUpdateAIdVVersion: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(v.number(), v.integer()),
        version: v.pipe(v.number(), v.integer()),
        deployment_msg: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsUGuestEntryPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(GuestEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsUPublicAppPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(AppWithLastVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsUEmbedTokenSecret: t.procedure
    .input(
      v.object({ workspace: v.string(), secret: v.string(), sdk_consent: v.optional(v.boolean()) }),
    )
    .output(EmbedTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsUPublicResourcePath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsSecretOfPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsSecretOfLatestVersionPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsGetVId: t.procedure
    .input(v.object({ workspace: v.string(), id: v.pipe(v.number(), v.integer()) }))
    .output(AppWithLastVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceAppsDeletePath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsUpdatePath: t.procedure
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
    .output(AppDeployedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsCreateRawSource: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsUpdateRawSourcePath: t.procedure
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
    .output(AppDeployedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsUpdateRawPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(AppDeployedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsCustomPathExistsCustomPath: t.procedure
    .input(v.object({ workspace: v.string(), custom_path: v.string() }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsSignS3Objects: t.procedure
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
    .output(v.array(S3ObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsUExecuteComponentPath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsUUploadS3FilePath: t.procedure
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
    .output(v.object({ file_key: v.string(), delete_token: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceAppsUDeleteS3File: t.procedure
    .input(v.object({ workspace: v.string(), delete_token: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsULoadFileMetadataPath: t.procedure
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
    .output(WindmillFileMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsULoadFilePreviewPath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        file_key: v.string(),
        file_size_in_bytes: v.optional(v.pipe(v.number(), v.integer())),
        file_mime_type: v.optional(v.string()),
        csv_separator: v.optional(v.string()),
        csv_has_header: v.optional(v.boolean()),
        read_bytes_from: v.pipe(v.number(), v.integer()),
        read_bytes_length: v.pipe(v.number(), v.integer()),
        storage: v.optional(v.string()),
        sig: v.optional(v.string()),
        exp: v.optional(v.string()),
      }),
    )
    .output(WindmillFilePreviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsULoadParquetPreviewPath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        file_key: v.string(),
        offset: v.optional(v.number()),
        limit: v.optional(v.number()),
        sort_col: v.optional(v.string()),
        sort_desc: v.optional(v.boolean()),
        search_col: v.optional(v.string()),
        search_term: v.optional(v.string()),
        storage: v.optional(v.string()),
        filters: v.optional(v.string()),
        sig: v.optional(v.string()),
        exp: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsULoadCsvPreviewPath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        file_key: v.string(),
        offset: v.optional(v.number()),
        limit: v.optional(v.number()),
        sort_col: v.optional(v.string()),
        sort_desc: v.optional(v.boolean()),
        search_col: v.optional(v.string()),
        search_term: v.optional(v.string()),
        storage: v.optional(v.string()),
        csv_separator: v.optional(v.string()),
        csv_has_header: v.optional(v.boolean()),
        filters: v.optional(v.string()),
        sig: v.optional(v.string()),
        exp: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsULoadTableCountPath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        file_key: v.string(),
        search_col: v.optional(v.string()),
        search_term: v.optional(v.string()),
        storage: v.optional(v.string()),
        csv_separator: v.optional(v.string()),
        csv_has_header: v.optional(v.boolean()),
        filters: v.optional(v.string()),
        sig: v.optional(v.string()),
        exp: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ count: v.number() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsUDownloadS3ParquetFileAsCsvPath: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunFPath: t.procedure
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
        scheduled_in_secs: v.optional(v.pipe(v.number(), v.integer())),
        skip_preprocessor: v.optional(v.boolean()),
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
        invisible_to_owner: v.optional(v.boolean()),
        memory_id: v.optional(v.string()),
        take_over: v.optional(v.boolean()),
        body: ScriptArgsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunFvVersion: t.procedure
    .input(
      v.object({
        workspace: v.string(),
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
        scheduled_for: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        scheduled_in_secs: v.optional(v.pipe(v.number(), v.integer())),
        skip_preprocessor: v.optional(v.boolean()),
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
        invisible_to_owner: v.optional(v.boolean()),
        memory_id: v.optional(v.string()),
        take_over: v.optional(v.boolean()),
        body: ScriptArgsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunBatchRerunJobs: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRestartFId: t.procedure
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
        scheduled_in_secs: v.optional(v.pipe(v.number(), v.integer())),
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
        invisible_to_owner: v.optional(v.boolean()),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunHHash: t.procedure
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
        scheduled_in_secs: v.optional(v.pipe(v.number(), v.integer())),
        skip_preprocessor: v.optional(v.boolean()),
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
        invisible_to_owner: v.optional(v.boolean()),
        body: v.object({}),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunPreview: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        include_header: v.optional(v.string()),
        invisible_to_owner: v.optional(v.boolean()),
        timeout: v.optional(v.pipe(v.number(), v.integer())),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunInlinePreview: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        content: v.pipe(v.string(), v.description('The code to run')),
        args: ScriptArgsSchema,
        language: ScriptLangSchema,
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunInlinePPath: t.procedure
    .input(
      v.object({ workspace: v.string(), path: v.string(), args: v.optional(ScriptArgsSchema) }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunInlineHHash: t.procedure
    .input(
      v.object({ workspace: v.string(), hash: v.string(), args: v.optional(ScriptArgsSchema) }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunWaitResultPreview: t.procedure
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
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsWorkflowAsCodeJobIdEntrypoint: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        job_id: v.string(),
        entrypoint: v.string(),
        args: ScriptArgsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunDependencies: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        raw_scripts: v.array(RawScriptForDependenciesSchema),
        entrypoint: v.string(),
      }),
    )
    .output(v.object({ lock: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunDependenciesAsync: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        raw_scripts: v.array(RawScriptForDependenciesSchema),
        entrypoint: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunFlowDependenciesAsync: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string(), flow_value: FlowValueSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunFlowTestPath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunPreviewFlow: t.procedure
    .input(
      v.pipe(
        v.looseObject({
          workspace: v.string(),
          include_header: v.optional(v.string()),
          invisible_to_owner: v.optional(v.boolean()),
          job_id: v.optional(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          memory_id: v.optional(v.string()),
          take_over: v.optional(v.boolean()),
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
        v.check((input) => ['content'].every((key) => key in input)),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunAgentPath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        memory_id: v.optional(v.string()),
        take_over: v.optional(v.boolean()),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunWaitResultPreviewFlow: t.procedure
    .input(
      v.pipe(
        v.looseObject({
          workspace: v.string(),
          memory_id: v.optional(v.string()),
          take_over: v.optional(v.boolean()),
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
        v.check((input) => ['content'].every((key) => key in input)),
      ),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunDynamicSelect: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsQueueList: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        order_desc: v.optional(v.boolean()),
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
        success: v.optional(v.boolean()),
        scheduled_for_before_now: v.optional(v.boolean()),
        job_kinds: v.optional(v.string()),
        suspended: v.optional(v.boolean()),
        running: v.optional(v.boolean()),
        args: v.optional(v.string()),
        result: v.optional(v.string()),
        allow_wildcards: v.optional(v.boolean()),
        tag: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        all_workspaces: v.optional(v.boolean()),
        is_not_schedule: v.optional(v.boolean()),
      }),
    )
    .output(v.array(QueuedJobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsQueueCount: t.procedure
    .input(v.object({ workspace: v.string(), all_workspaces: v.optional(v.boolean()) }))
    .output(
      v.object({
        database_length: v.pipe(v.number(), v.integer()),
        suspended: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsOldest: t.procedure
    .input(v.object({ workspace: v.string(), all_workspaces: v.optional(v.boolean()) }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsCompletedCount: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.object({ database_length: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsCompletedCountJobs: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        completed_after_s_ago: v.optional(v.pipe(v.number(), v.integer())),
        success: v.optional(v.boolean()),
        tags: v.optional(v.string()),
        all_workspaces: v.optional(v.boolean()),
      }),
    )
    .output(v.pipe(v.number(), v.integer()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsListFilteredUuids: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        order_desc: v.optional(v.boolean()),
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
        running: v.optional(v.boolean()),
        scheduled_for_before_now: v.optional(v.boolean()),
        job_kinds: v.optional(v.string()),
        suspended: v.optional(v.boolean()),
        args: v.optional(v.string()),
        tag: v.optional(v.string()),
        result: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        is_skipped: v.optional(v.boolean()),
        resolved: v.optional(v.boolean()),
        is_flow_step: v.optional(v.boolean()),
        has_null_parent: v.optional(v.boolean()),
        success: v.optional(v.boolean()),
        status: v.optional(v.picklist(['success', 'failure', 'canceled', 'skipped'])),
        all_workspaces: v.optional(v.boolean()),
        is_not_schedule: v.optional(v.boolean()),
      }),
    )
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsQueueListFilteredUuids: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        order_desc: v.optional(v.boolean()),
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
        success: v.optional(v.boolean()),
        scheduled_for_before_now: v.optional(v.boolean()),
        job_kinds: v.optional(v.string()),
        suspended: v.optional(v.boolean()),
        running: v.optional(v.boolean()),
        args: v.optional(v.string()),
        result: v.optional(v.string()),
        allow_wildcards: v.optional(v.boolean()),
        tag: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        concurrency_key: v.optional(v.string()),
        has_null_parent: v.optional(v.boolean()),
        all_workspaces: v.optional(v.boolean()),
        is_not_schedule: v.optional(v.boolean()),
      }),
    )
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsQueueRunNowId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsQueueCancelSelection: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        force_cancel: v.optional(v.boolean()),
        all_workspaces: v.optional(v.boolean()),
        body: v.array(v.string()),
      }),
    )
    .output(v.array(v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsGetOtelTracesId: t.procedure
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
    .output(v.array(v.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceTriggerTriggerKindResumeSuspendedTriggerJobsTriggerPath: t.procedure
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
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceTriggerTriggerKindCancelSuspendedTriggerJobsTriggerPath: t.procedure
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
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsCompletedList: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        order_desc: v.optional(v.boolean()),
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
        success: v.optional(v.boolean()),
        status: v.optional(v.picklist(['success', 'failure', 'canceled', 'skipped'])),
        job_kinds: v.optional(v.string()),
        args: v.optional(v.string()),
        result: v.optional(v.string()),
        allow_wildcards: v.optional(v.boolean()),
        tag: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        is_skipped: v.optional(v.boolean()),
        resolved: v.optional(v.boolean()),
        is_flow_step: v.optional(v.boolean()),
        has_null_parent: v.optional(v.boolean()),
        is_not_schedule: v.optional(v.boolean()),
      }),
    )
    .output(v.array(CompletedJobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsCompletedExport: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(ExportableCompletedJobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsCompletedImport: t.procedure
    .input(v.object({ workspace: v.string(), body: v.array(ExportableCompletedJobSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsQueueExport: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(ExportableQueuedJobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsQueueImport: t.procedure
    .input(v.object({ workspace: v.string(), body: v.array(ExportableQueuedJobSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsDelete: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        body: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description('Array of job IDs to delete'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRecentRuns: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRecentRunsHide: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        items: v.array(
          v.object({ kind: v.picklist(['script', 'flow', 'agent']), path: v.string() }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRecentRunsUnhide: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        items: v.array(
          v.object({ kind: v.picklist(['script', 'flow', 'agent']), path: v.string() }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsList: t.procedure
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
        running: v.optional(v.boolean()),
        scheduled_for_before_now: v.optional(v.boolean()),
        job_kinds: v.optional(v.string()),
        suspended: v.optional(v.boolean()),
        args: v.optional(v.string()),
        tag: v.optional(v.string()),
        result: v.optional(v.string()),
        allow_wildcards: v.optional(v.boolean()),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        trigger_kind: v.optional(v.string()),
        is_skipped: v.optional(v.boolean()),
        resolved: v.optional(v.boolean()),
        is_flow_step: v.optional(v.boolean()),
        has_null_parent: v.optional(v.boolean()),
        success: v.optional(v.boolean()),
        status: v.optional(v.picklist(['success', 'failure', 'canceled', 'skipped'])),
        all_workspaces: v.optional(v.boolean()),
        is_not_schedule: v.optional(v.boolean()),
        excludes_entrypoint_override: v.optional(v.boolean()),
        broad_filter: v.optional(v.string()),
      }),
    )
    .output(v.array(JobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetId: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        no_logs: v.optional(v.boolean()),
        no_code: v.optional(v.boolean()),
        approval_token: v.optional(v.string()),
      }),
    )
    .output(JobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetRootJobIdId: t.procedure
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
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsWorkerIsDrainingId: t.procedure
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
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetLogsId: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        remove_ansi_warnings: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetFlowAllLogsId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetFlowAllLogsStructuredId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetFlowAllResultsId: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        max_result_len: v.optional(v.pipe(v.number(), v.integer())),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetCompletedLogsTailId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetArgsId: t.procedure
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
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsUQueueGetStartedAtByIds: t.procedure
    .input(v.object({ workspace: v.string(), body: v.array(v.string()) }))
    .output(
      v.array(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetupdateId: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        running: v.optional(v.boolean()),
        log_offset: v.optional(v.pipe(v.number(), v.integer())),
        stream_offset: v.optional(v.pipe(v.number(), v.integer())),
        get_progress: v.optional(v.boolean()),
        no_logs: v.optional(v.boolean()),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetupdateSseId: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        running: v.optional(v.boolean()),
        log_offset: v.optional(v.pipe(v.number(), v.integer())),
        stream_offset: v.optional(v.pipe(v.number(), v.integer())),
        get_progress: v.optional(v.boolean()),
        only_result: v.optional(v.boolean()),
        no_logs: v.optional(v.boolean()),
        fast: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetLogFilePath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetFlowDebugInfoId: t.procedure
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
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUCompletedGetId: t.procedure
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
    .output(CompletedJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUCompletedGetResultId: t.procedure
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
        resume_id: v.optional(v.pipe(v.number(), v.integer())),
        secret: v.optional(v.string()),
        approver: v.optional(v.string()),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUCompletedGetResultShapeId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUCompletedGetResultMaybeId: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        get_started: v.optional(v.boolean()),
        wait_for_child: v.optional(v.boolean()),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUCompletedGetTimingId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUDispatchEventsId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsAssetDispatchEdges: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsCompletedDeleteId: t.procedure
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
    .output(CompletedJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsCompletedResolve: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsCompletedUnresolve: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsUQueueCancelId: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsUQueueCancelPersistentPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string(), reason: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsUQueueForceCancelId: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsQueuePositionScheduledFor: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        scheduled_for: v.pipe(
          v.pipe(v.number(), v.integer()),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsQueueScheduledForId: t.procedure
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
    .output(v.pipe(v.number(), v.integer()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsJobSignatureIdResumeId: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        resume_id: v.pipe(v.number(), v.integer()),
        approver: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsResumeUrlsIdResumeId: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        resume_id: v.pipe(v.number(), v.integer()),
        approver: v.optional(v.string()),
        flow_level: v.optional(v.boolean()),
      }),
    )
    .output(v.object({ approvalPage: v.string(), resume: v.string(), cancel: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsWacApprovalUrlsIdStepKey: t.procedure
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
    .output(v.object({ approvalPage: v.string(), resume: v.string(), cancel: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsSlackApprovalId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsTeamsApprovalId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsUFlowResumeSuspendedJobId: t.procedure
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
        approved: v.pipe(
          v.optional(v.boolean(), true),
          v.description('whether to approve (true) or cancel (false) the job'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUFlowApprovalInfoJobId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUResumeIdResumeIdSignature: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        payload: v.optional(v.string()),
        resume_id: v.pipe(v.number(), v.integer()),
        signature: v.string(),
        approver: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsUResumeIdResumeIdSignature: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        resume_id: v.pipe(v.number(), v.integer()),
        signature: v.string(),
        approver: v.optional(v.string()),
        body: v.object({}),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsFlowUserStatesIdKey: t.procedure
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
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsFlowUserStatesIdKey: t.procedure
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
        body: v.any(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsFlowResumeId: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        body: v.object({}),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUCancelIdResumeIdSignature: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        resume_id: v.pipe(v.number(), v.integer()),
        signature: v.string(),
        approver: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsUCancelIdResumeIdSignature: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        resume_id: v.pipe(v.number(), v.integer()),
        signature: v.string(),
        approver: v.optional(v.string()),
        body: v.object({}),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetFlowIdResumeIdSignature: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        resume_id: v.pipe(v.number(), v.integer()),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSchedulesCreate: t.procedure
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
        args: v.nullable(ScriptArgsSchema),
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
        on_failure_extra_args: v.optional(v.nullable(ScriptArgsSchema)),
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
        on_recovery_extra_args: v.optional(v.nullable(ScriptArgsSchema)),
        on_success: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Path to a script or flow to run after each successful execution'),
          ),
        ),
        on_success_extra_args: v.optional(v.nullable(ScriptArgsSchema)),
        ws_error_handler_muted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "If true, the workspace-level error handler will not be triggered for this schedule's failures",
            ),
          ),
        ),
        retry: v.optional(v.nullable(RetrySchema)),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSchedulesUpdatePath: t.procedure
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
        args: v.nullable(ScriptArgsSchema),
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
        on_failure_extra_args: v.optional(v.nullable(ScriptArgsSchema)),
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
        on_recovery_extra_args: v.optional(v.nullable(ScriptArgsSchema)),
        on_success: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Path to a script or flow to run after each successful execution'),
          ),
        ),
        on_success_extra_args: v.optional(v.nullable(ScriptArgsSchema)),
        ws_error_handler_muted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "If true, the workspace-level error handler will not be triggered for this schedule's failures",
            ),
          ),
        ),
        retry: v.optional(v.nullable(RetrySchema)),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSchedulesSetenabledPath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceSchedulesDeletePath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSchedulesGetPath: t.procedure
    .input(
      v.object({ workspace: v.string(), path: v.string(), get_draft: v.optional(v.boolean()) }),
    )
    .output(v.intersect([ScheduleSchema, UserDraftOverlaySchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSchedulesExistsPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSchedulesList: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        args: v.optional(v.string()),
        path: v.optional(v.string()),
        is_flow: v.optional(v.boolean()),
        path_start: v.optional(v.string()),
        schedule_path: v.optional(v.string()),
        description: v.optional(v.string()),
        summary: v.optional(v.string()),
        broad_filter: v.optional(v.string()),
        label: v.optional(v.string()),
        include_draft_only: v.optional(v.boolean()),
      }),
    )
    .output(v.array(ScheduleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSchedulesListWithJobs: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(ScheduleWJobsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSchedulesSetdefaulthandler: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOpenapiGenerate: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        info: v.optional(OpenapiV3InfoSchema),
        url: v.optional(v.string()),
        openapi_spec_format: v.optional(OpenapiSpecFormatSchema),
        http_route_filters: v.optional(v.array(OpenapiHttpRouteFiltersSchema)),
        webhook_filters: v.optional(v.array(WebhookFiltersSchema)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOpenapiDownload: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        info: v.optional(OpenapiV3InfoSchema),
        url: v.optional(v.string()),
        openapi_spec_format: v.optional(OpenapiSpecFormatSchema),
        http_route_filters: v.optional(v.array(OpenapiHttpRouteFiltersSchema)),
        webhook_filters: v.optional(v.array(WebhookFiltersSchema)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHttpTriggersCreateMany: t.procedure
    .input(v.object({ workspace: v.string(), body: v.array(NewHttpTriggerSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHttpTriggersCreate: t.procedure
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
        http_method: v.pipe(
          HttpMethodSchema,
          v.description('HTTP method (get, post, put, delete, patch) that triggers this endpoint'),
        ),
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
        request_type: v.optional(
          v.pipe(
            HttpRequestTypeSchema,
            v.description(
              "How the request is handled - 'sync' waits for result, 'async' returns job ID immediately, 'sync_sse' streams results via Server-Sent Events",
            ),
          ),
        ),
        authentication_method: v.pipe(
          AuthenticationMethodSchema,
          v.description(
            "How requests are authenticated - 'none' (public), 'windmill' (Windmill token), 'api_key', 'basic_http', 'custom_script', 'signature'",
          ),
        ),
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
        error_handler_args: v.optional(
          v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler')),
        ),
        retry: v.optional(
          v.pipe(RetrySchema, v.description('Retry configuration for failed executions')),
        ),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHttpTriggersUpdatePath: t.procedure
    .input(
      v.pipe(
        v.looseObject({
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
          http_method: v.pipe(
            HttpMethodSchema,
            v.description(
              'HTTP method (get, post, put, delete, patch) that triggers this endpoint',
            ),
          ),
          is_async: v.optional(
            v.pipe(v.boolean(), v.description('Deprecated, use request_type instead')),
          ),
          request_type: v.optional(
            v.pipe(
              HttpRequestTypeSchema,
              v.description(
                "How the request is handled - 'sync' waits for result, 'async' returns job ID immediately, 'sync_sse' streams results via Server-Sent Events",
              ),
            ),
          ),
          authentication_method: v.pipe(
            AuthenticationMethodSchema,
            v.description(
              "How requests are authenticated - 'none' (public), 'windmill' (Windmill token), 'api_key', 'basic_http', 'custom_script', 'signature'",
            ),
          ),
          is_static_website: v.pipe(
            v.boolean(),
            v.description(
              'If true, serves static files from S3/storage instead of running a script',
            ),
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
              v.nullable(
                v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(256))), v.maxLength(100)),
              ),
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
          error_handler_args: v.optional(
            v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler')),
          ),
          retry: v.optional(
            v.pipe(RetrySchema, v.description('Retry configuration for failed executions')),
          ),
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
        v.check((input) => ['kind'].every((key) => key in input)),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceHttpTriggersDeletePath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceHttpTriggersGetPath: t.procedure
    .input(
      v.object({ workspace: v.string(), path: v.string(), get_draft: v.optional(v.boolean()) }),
    )
    .output(v.intersect([HttpTriggerSchema, UserDraftOverlaySchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceHttpTriggersList: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        path: v.optional(v.string()),
        is_flow: v.optional(v.boolean()),
        path_start: v.optional(v.string()),
        label: v.optional(v.string()),
        include_draft_only: v.optional(v.boolean()),
      }),
    )
    .output(v.array(HttpTriggerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceHttpTriggersExistsPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHttpTriggersRouteExists: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        route_path: v.string(),
        http_method: HttpMethodSchema,
        trigger_path: v.optional(v.string()),
        workspaced_route: v.optional(v.boolean()),
      }),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHttpTriggersSetmodePath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWebsocketTriggersCreate: t.procedure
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
        filter_logic: v.pipe(
          v.optional(v.picklist(['and', 'or']), 'and'),
          v.description(
            "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
          ),
        ),
        run_on_filter_error: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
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
        url_runnable_args: v.optional(
          v.pipe(
            v.nullable(ScriptArgsSchema),
            v.description('Arguments to pass to the script/flow that computes the WebSocket URL'),
          ),
        ),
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
        heartbeat: v.optional(
          v.pipe(
            v.nullable(WebsocketHeartbeatSchema),
            v.description('Optional periodic heartbeat message configuration'),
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
        error_handler_args: v.optional(
          v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler')),
        ),
        retry: v.optional(
          v.pipe(RetrySchema, v.description('Retry configuration for failed executions')),
        ),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWebsocketTriggersUpdatePath: t.procedure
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
        filter_logic: v.pipe(
          v.optional(v.picklist(['and', 'or']), 'and'),
          v.description(
            "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
          ),
        ),
        run_on_filter_error: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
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
        url_runnable_args: v.optional(
          v.pipe(
            v.nullable(ScriptArgsSchema),
            v.description('Arguments to pass to the script/flow that computes the WebSocket URL'),
          ),
        ),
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
        heartbeat: v.optional(
          v.pipe(
            v.nullable(WebsocketHeartbeatSchema),
            v.description('Optional periodic heartbeat message configuration'),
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
        error_handler_args: v.optional(
          v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler')),
        ),
        retry: v.optional(
          v.pipe(RetrySchema, v.description('Retry configuration for failed executions')),
        ),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceWebsocketTriggersDeletePath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWebsocketTriggersGetPath: t.procedure
    .input(
      v.object({ workspace: v.string(), path: v.string(), get_draft: v.optional(v.boolean()) }),
    )
    .output(v.intersect([WebsocketTriggerSchema, UserDraftOverlaySchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWebsocketTriggersList: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        path: v.optional(v.string()),
        is_flow: v.optional(v.boolean()),
        path_start: v.optional(v.string()),
        label: v.optional(v.string()),
        include_draft_only: v.optional(v.boolean()),
      }),
    )
    .output(v.array(WebsocketTriggerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWebsocketTriggersExistsPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWebsocketTriggersSetmodePath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWebsocketTriggersTest: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        url: v.string(),
        url_runnable_args: v.optional(ScriptArgsSchema),
        can_return_message: v.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceKafkaTriggersCreate: t.procedure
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
        filter_logic: v.pipe(
          v.optional(v.picklist(['and', 'or']), 'and'),
          v.description(
            "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
          ),
        ),
        run_on_filter_error: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
          ),
        ),
        auto_offset_reset: v.pipe(
          v.optional(v.picklist(['latest', 'earliest']), 'latest'),
          v.description('Initial offset behavior when consumer group has no committed offset.'),
        ),
        auto_commit: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'When true (default), offsets are committed automatically after receiving each message. When false, you must manually commit offsets using the commit_offsets endpoint.',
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
        error_handler_args: v.optional(
          v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler')),
        ),
        retry: v.optional(
          v.pipe(RetrySchema, v.description('Retry configuration for failed executions')),
        ),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceKafkaTriggersUpdatePath: t.procedure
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
        filter_logic: v.pipe(
          v.optional(v.picklist(['and', 'or']), 'and'),
          v.description(
            "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
          ),
        ),
        run_on_filter_error: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
          ),
        ),
        auto_offset_reset: v.pipe(
          v.optional(v.picklist(['latest', 'earliest']), 'latest'),
          v.description('Initial offset behavior when consumer group has no committed offset.'),
        ),
        auto_commit: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'When true (default), offsets are committed automatically after receiving each message. When false, you must manually commit offsets using the commit_offsets endpoint.',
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
        error_handler_args: v.optional(
          v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler')),
        ),
        retry: v.optional(
          v.pipe(RetrySchema, v.description('Retry configuration for failed executions')),
        ),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceKafkaTriggersDeletePath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceKafkaTriggersGetPath: t.procedure
    .input(
      v.object({ workspace: v.string(), path: v.string(), get_draft: v.optional(v.boolean()) }),
    )
    .output(v.intersect([KafkaTriggerSchema, UserDraftOverlaySchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceKafkaTriggersList: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        path: v.optional(v.string()),
        is_flow: v.optional(v.boolean()),
        path_start: v.optional(v.string()),
        label: v.optional(v.string()),
        include_draft_only: v.optional(v.boolean()),
      }),
    )
    .output(v.array(KafkaTriggerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceKafkaTriggersExistsPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceKafkaTriggersSetmodePath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceKafkaTriggersTest: t.procedure
    .input(v.object({ workspace: v.string(), connection: v.object({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceKafkaTriggersResetOffsetsPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceKafkaTriggersCommitOffsetsPath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNatsTriggersCreate: t.procedure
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
        error_handler_args: v.optional(
          v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler')),
        ),
        retry: v.optional(
          v.pipe(RetrySchema, v.description('Retry configuration for failed executions')),
        ),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNatsTriggersUpdatePath: t.procedure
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
        error_handler_args: v.optional(
          v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler')),
        ),
        retry: v.optional(
          v.pipe(RetrySchema, v.description('Retry configuration for failed executions')),
        ),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceNatsTriggersDeletePath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNatsTriggersGetPath: t.procedure
    .input(
      v.object({ workspace: v.string(), path: v.string(), get_draft: v.optional(v.boolean()) }),
    )
    .output(v.intersect([NatsTriggerSchema, UserDraftOverlaySchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNatsTriggersList: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        path: v.optional(v.string()),
        is_flow: v.optional(v.boolean()),
        path_start: v.optional(v.string()),
        label: v.optional(v.string()),
        include_draft_only: v.optional(v.boolean()),
      }),
    )
    .output(v.array(NatsTriggerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNatsTriggersExistsPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNatsTriggersSetmodePath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNatsTriggersTest: t.procedure
    .input(v.object({ workspace: v.string(), connection: v.object({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSqsTriggersCreate: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        queue_url: v.pipe(
          v.string(),
          v.description('The full URL of the AWS SQS queue to poll for messages'),
        ),
        aws_auth_resource_type: v.pipe(
          AwsAuthResourceTypeSchema,
          v.description(
            "Authentication type - 'credentials' for access key/secret, 'oidc' for OpenID Connect",
          ),
        ),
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
        error_handler_args: v.optional(
          v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler')),
        ),
        retry: v.optional(
          v.pipe(RetrySchema, v.description('Retry configuration for failed executions')),
        ),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSqsTriggersUpdatePath: t.procedure
    .input(
      v.pipe(
        v.looseObject({
          workspace: v.string(),
          path: v.string(),
          queue_url: v.pipe(
            v.string(),
            v.description('The full URL of the AWS SQS queue to poll for messages'),
          ),
          aws_auth_resource_type: v.pipe(
            AwsAuthResourceTypeSchema,
            v.description(
              "Authentication type - 'credentials' for access key/secret, 'oidc' for OpenID Connect",
            ),
          ),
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
          error_handler_args: v.optional(
            v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler')),
          ),
          retry: v.optional(
            v.pipe(RetrySchema, v.description('Retry configuration for failed executions')),
          ),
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
        v.check((input) => ['enabled'].every((key) => key in input)),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceSqsTriggersDeletePath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSqsTriggersGetPath: t.procedure
    .input(
      v.object({ workspace: v.string(), path: v.string(), get_draft: v.optional(v.boolean()) }),
    )
    .output(v.intersect([SqsTriggerSchema, UserDraftOverlaySchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSqsTriggersList: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        path: v.optional(v.string()),
        is_flow: v.optional(v.boolean()),
        path_start: v.optional(v.string()),
        label: v.optional(v.string()),
        include_draft_only: v.optional(v.boolean()),
      }),
    )
    .output(v.array(SqsTriggerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSqsTriggersExistsPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSqsTriggersSetmodePath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSqsTriggersTest: t.procedure
    .input(v.object({ workspace: v.string(), connection: v.object({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersIntegrationsList: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.array(WorkspaceIntegrationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersIntegrationsWorkspaceApps: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.array(NativeServiceNameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersIntegrationsServiceNameRequiredScopes: t.procedure
    .input(v.object({ workspace: v.string(), service_name: NativeServiceNameSchema }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersIntegrationsServiceNameExists: t.procedure
    .input(v.object({ workspace: v.string(), service_name: NativeServiceNameSchema }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNativeTriggersIntegrationsServiceNameCreate: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNativeTriggersIntegrationsServiceNameGenerateConnectUrl: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        service_name: NativeServiceNameSchema,
        scopes: v.optional(v.array(v.string())),
      }),
    )
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersIntegrationsServiceNameInstanceSharingAvailable: t.procedure
    .input(v.object({ workspace: v.string(), service_name: NativeServiceNameSchema }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersIntegrationsServiceNameConnections: t.procedure
    .input(v.object({ workspace: v.string(), service_name: NativeServiceNameSchema }))
    .output(v.array(NativeTriggerConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceNativeTriggersIntegrationsServiceNameConnectionsDelete: t.procedure
    .input(
      v.object({ workspace: v.string(), service_name: NativeServiceNameSchema, path: v.string() }),
    )
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNativeTriggersIntegrationsServiceNameWorkspaceConnection: t.procedure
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
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceNativeTriggersIntegrationsServiceNameDelete: t.procedure
    .input(v.object({ workspace: v.string(), service_name: NativeServiceNameSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNativeTriggersIntegrationsServiceNameCallback: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        service_name: NativeServiceNameSchema,
        code: v.string(),
        state: v.string(),
      }),
    )
    .output(TokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNativeTriggersServiceNameCreate: t.procedure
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
    .output(CreateTriggerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNativeTriggersServiceNameUpdateExternalId: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersServiceNameGetExternalId: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        service_name: NativeServiceNameSchema,
        external_id: v.string(),
      }),
    )
    .output(NativeTriggerWithExternalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceNativeTriggersServiceNameDeleteExternalId: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        service_name: NativeServiceNameSchema,
        external_id: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNativeTriggersServiceNameSetenabledExternalId: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        service_name: NativeServiceNameSchema,
        external_id: v.string(),
        enabled: v.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersServiceNameList: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        service_name: NativeServiceNameSchema,
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        path: v.optional(v.string()),
        is_flow: v.optional(v.boolean()),
        label: v.optional(v.string()),
        include_draft_only: v.optional(v.boolean()),
      }),
    )
    .output(v.array(NativeTriggerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersServiceNameExistsExternalId: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        service_name: NativeServiceNameSchema,
        external_id: v.string(),
      }),
    )
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNativeTriggersServiceNameSync: t.procedure
    .input(v.object({ workspace: v.string(), service_name: NativeServiceNameSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersNextcloudEvents: t.procedure
    .input(v.object({ workspace: v.string(), connection_path: v.optional(v.string()) }))
    .output(v.array(NextCloudEventTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersGoogleCalendars: t.procedure
    .input(v.object({ workspace: v.string(), connection_path: v.optional(v.string()) }))
    .output(v.array(GoogleCalendarEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersGoogleDriveFiles: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        connection_path: v.optional(v.string()),
        q: v.optional(v.string()),
        parent_id: v.optional(v.string()),
        page_token: v.optional(v.string()),
        shared_with_me: v.optional(v.boolean(), false),
      }),
    )
    .output(GoogleDriveFilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersGoogleDriveSharedDrives: t.procedure
    .input(v.object({ workspace: v.string(), connection_path: v.optional(v.string()) }))
    .output(v.array(SharedDriveEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersGithubRepos: t.procedure
    .input(v.object({ workspace: v.string(), connection_path: v.optional(v.string()) }))
    .output(v.array(GithubRepoEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceMqttTriggersCreate: t.procedure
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
        v3_config: v.optional(
          v.pipe(
            v.nullable(MqttV3ConfigSchema),
            v.description('MQTT v3 specific configuration (clean_session)'),
          ),
        ),
        v5_config: v.optional(
          v.pipe(
            v.nullable(MqttV5ConfigSchema),
            v.description(
              'MQTT v5 specific configuration (clean_start, topic_alias_maximum, session_expiry_interval)',
            ),
          ),
        ),
        client_version: v.optional(
          v.pipe(
            v.nullable(MqttClientVersionSchema),
            v.description("MQTT protocol version ('v3' or 'v5')"),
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
        error_handler_args: v.optional(
          v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler')),
        ),
        retry: v.optional(
          v.pipe(RetrySchema, v.description('Retry configuration for failed executions')),
        ),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceMqttTriggersUpdatePath: t.procedure
    .input(
      v.pipe(
        v.looseObject({
          workspace: v.string(),
          path: v.string(),
          mqtt_resource_path: v.pipe(
            v.string(),
            v.description('Path to the MQTT resource containing broker connection configuration'),
          ),
          subscribe_topics: v.pipe(
            v.array(MqttSubscribeTopicSchema),
            v.description(
              'Array of MQTT topics to subscribe to, each with topic name and QoS level',
            ),
          ),
          client_id: v.optional(
            v.pipe(v.nullable(v.string()), v.description('MQTT client ID for this connection')),
          ),
          v3_config: v.optional(
            v.pipe(
              v.nullable(MqttV3ConfigSchema),
              v.description('MQTT v3 specific configuration (clean_session)'),
            ),
          ),
          v5_config: v.optional(
            v.pipe(
              v.nullable(MqttV5ConfigSchema),
              v.description(
                'MQTT v5 specific configuration (clean_start, topic_alias_maximum, session_expiry_interval)',
              ),
            ),
          ),
          client_version: v.optional(
            v.pipe(
              v.nullable(MqttClientVersionSchema),
              v.description("MQTT protocol version ('v3' or 'v5')"),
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
          error_handler_args: v.optional(
            v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler')),
          ),
          retry: v.optional(
            v.pipe(RetrySchema, v.description('Retry configuration for failed executions')),
          ),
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
        v.check((input) => ['enabled'].every((key) => key in input)),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceMqttTriggersDeletePath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceMqttTriggersGetPath: t.procedure
    .input(
      v.object({ workspace: v.string(), path: v.string(), get_draft: v.optional(v.boolean()) }),
    )
    .output(v.intersect([MqttTriggerSchema, UserDraftOverlaySchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceMqttTriggersList: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        path: v.optional(v.string()),
        is_flow: v.optional(v.boolean()),
        path_start: v.optional(v.string()),
        label: v.optional(v.string()),
        include_draft_only: v.optional(v.boolean()),
      }),
    )
    .output(v.array(MqttTriggerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceMqttTriggersExistsPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceMqttTriggersSetmodePath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceMqttTriggersTest: t.procedure
    .input(v.object({ workspace: v.string(), connection: v.object({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAmqpTriggersCreate: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        amqp_resource_path: v.pipe(
          v.string(),
          v.description('Path to the AMQP resource containing broker connection configuration'),
        ),
        queue_name: v.pipe(v.string(), v.description('Name of the queue to consume messages from')),
        exchange: v.optional(
          v.pipe(
            v.nullable(AmqpExchangeSchema),
            v.description('Optional exchange binding for the consumed queue'),
          ),
        ),
        options: v.optional(
          v.pipe(
            v.nullable(AmqpOptionsSchema),
            v.description('Optional consumer options (queue declaration, prefetch)'),
          ),
        ),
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
        error_handler_args: v.optional(
          v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler')),
        ),
        retry: v.optional(
          v.pipe(RetrySchema, v.description('Retry configuration for failed executions')),
        ),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAmqpTriggersUpdatePath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        amqp_resource_path: v.pipe(
          v.string(),
          v.description('Path to the AMQP resource containing broker connection configuration'),
        ),
        queue_name: v.pipe(v.string(), v.description('Name of the queue to consume messages from')),
        exchange: v.optional(
          v.pipe(
            v.nullable(AmqpExchangeSchema),
            v.description('Optional exchange binding for the consumed queue'),
          ),
        ),
        options: v.optional(
          v.pipe(
            v.nullable(AmqpOptionsSchema),
            v.description('Optional consumer options (queue declaration, prefetch)'),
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
        error_handler_args: v.optional(
          v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler')),
        ),
        retry: v.optional(
          v.pipe(RetrySchema, v.description('Retry configuration for failed executions')),
        ),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceAmqpTriggersDeletePath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAmqpTriggersGetPath: t.procedure
    .input(
      v.object({ workspace: v.string(), path: v.string(), get_draft: v.optional(v.boolean()) }),
    )
    .output(v.intersect([AmqpTriggerSchema, UserDraftOverlaySchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAmqpTriggersList: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        path: v.optional(v.string()),
        is_flow: v.optional(v.boolean()),
        path_start: v.optional(v.string()),
        label: v.optional(v.string()),
        include_draft_only: v.optional(v.boolean()),
      }),
    )
    .output(v.array(AmqpTriggerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAmqpTriggersExistsPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAmqpTriggersSetmodePath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAmqpTriggersTest: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        amqp_resource_path: v.pipe(
          v.string(),
          v.description('Path to the AMQP resource containing broker connection configuration'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGcpTriggersCreate: t.procedure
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
        delivery_config: v.optional(v.nullable(PushConfigSchema)),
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
        error_handler_args: v.optional(
          v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler.')),
        ),
        retry: v.optional(
          v.pipe(RetrySchema, v.description('Retry configuration for failed executions.')),
        ),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGcpTriggersUpdatePath: t.procedure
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
        delivery_config: v.optional(v.nullable(PushConfigSchema)),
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
        error_handler_args: v.optional(
          v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler.')),
        ),
        retry: v.optional(
          v.pipe(RetrySchema, v.description('Retry configuration for failed executions.')),
        ),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceGcpTriggersDeletePath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGcpTriggersGetPath: t.procedure
    .input(
      v.object({ workspace: v.string(), path: v.string(), get_draft: v.optional(v.boolean()) }),
    )
    .output(v.intersect([GcpTriggerSchema, UserDraftOverlaySchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGcpTriggersList: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        path: v.optional(v.string()),
        is_flow: v.optional(v.boolean()),
        path_start: v.optional(v.string()),
        label: v.optional(v.string()),
        include_draft_only: v.optional(v.boolean()),
      }),
    )
    .output(v.array(GcpTriggerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGcpTriggersExistsPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGcpTriggersSetmodePath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGcpTriggersTest: t.procedure
    .input(v.object({ workspace: v.string(), connection: v.object({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceGcpTriggersSubscriptionsDeletePath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        subscription_id: v.string(),
        project_id: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceGcpTriggersSubscriptionsDelete: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        subscription_id: v.string(),
        project_id: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGcpTriggersTopicsListPath: t.procedure
    .input(
      v.object({ workspace: v.string(), path: v.string(), project_id: v.optional(v.string()) }),
    )
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGcpTriggersTopicsList: t.procedure
    .input(v.object({ workspace: v.string(), project_id: v.optional(v.string()) }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGcpTriggersSubscriptionsListPath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        topic_id: v.string(),
        project_id: v.optional(v.string()),
      }),
    )
    .output(v.array(v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGcpTriggersSubscriptionsList: t.procedure
    .input(
      v.object({ workspace: v.string(), topic_id: v.string(), project_id: v.optional(v.string()) }),
    )
    .output(v.array(v.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAzureTriggersCreate: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAzureTriggersUpdatePath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceAzureTriggersDeletePath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAzureTriggersGetPath: t.procedure
    .input(
      v.object({ workspace: v.string(), path: v.string(), get_draft: v.optional(v.boolean()) }),
    )
    .output(v.intersect([AzureTriggerSchema, UserDraftOverlaySchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAzureTriggersList: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        path: v.optional(v.string()),
        is_flow: v.optional(v.boolean()),
        path_start: v.optional(v.string()),
        include_draft_only: v.optional(v.boolean()),
      }),
    )
    .output(v.array(AzureTriggerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAzureTriggersExistsPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAzureTriggersSetmodePath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAzureTriggersTest: t.procedure
    .input(v.object({ workspace: v.string(), azure_resource_path: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAzureTriggersNamespacesTopicsListPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string(), scope_resource_id: v.string() }))
    .output(v.array(v.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAzureTriggersNamespacesSubscriptionsListPath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        scope_resource_id: v.string(),
        topic_name: v.string(),
      }),
    )
    .output(v.array(v.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceAzureTriggersSubscriptionsDeletePath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        azure_mode: AzureModeSchema,
        scope_resource_id: v.string(),
        topic_name: v.optional(v.nullable(v.string())),
        subscription_name: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAzureTriggersNamespacesListPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.array(AzureArmResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAzureTriggersBasicTopicsListPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.array(AzureArmResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersPostgresVersionPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersIsValidPostgresConfigurationPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspacePostgresTriggersCreateTemplateScript: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        postgres_resource_path: v.string(),
        relations: v.array(RelationsSchema),
        language: LanguageSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersGetTemplateScriptId: t.procedure
    .input(v.object({ workspace: v.string(), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersSlotListPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.array(SlotListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspacePostgresTriggersSlotCreatePath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string(), name: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspacePostgresTriggersSlotDeletePath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string(), name: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersPublicationListPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersPublicationGetPublicationPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string(), publication: v.string() }))
    .output(PublicationDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspacePostgresTriggersPublicationCreatePublicationPath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        publication: v.string(),
        table_to_track: v.optional(v.array(RelationsSchema)),
        transaction_to_track: v.array(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspacePostgresTriggersPublicationUpdatePublicationPath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        publication: v.string(),
        table_to_track: v.optional(v.array(RelationsSchema)),
        transaction_to_track: v.array(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspacePostgresTriggersPublicationDeletePublicationPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string(), publication: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspacePostgresTriggersCreate: t.procedure
    .input(
      v.pipe(
        v.looseObject({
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
            v.description(
              'Path to the script or flow to execute when database changes are detected',
            ),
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
          publication: v.optional(
            v.pipe(
              PublicationDataSchema,
              v.description(
                'Configuration for creating/managing the publication (tables, operations)',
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
          error_handler_args: v.optional(
            v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler')),
          ),
          retry: v.optional(
            v.pipe(RetrySchema, v.description('Retry configuration for failed executions')),
          ),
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
        v.check((input) => ['enabled'].every((key) => key in input)),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspacePostgresTriggersUpdatePath: t.procedure
    .input(
      v.pipe(
        v.looseObject({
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
            v.description(
              'Path to the script or flow to execute when database changes are detected',
            ),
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
          publication: v.optional(
            v.pipe(
              PublicationDataSchema,
              v.description(
                'Configuration for creating/managing the publication (tables, operations)',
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
          error_handler_args: v.optional(
            v.pipe(ScriptArgsSchema, v.description('Arguments to pass to the error handler')),
          ),
          retry: v.optional(
            v.pipe(RetrySchema, v.description('Retry configuration for failed executions')),
          ),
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
        v.check((input) => ['enabled'].every((key) => key in input)),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspacePostgresTriggersDeletePath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersGetPath: t.procedure
    .input(
      v.object({ workspace: v.string(), path: v.string(), get_draft: v.optional(v.boolean()) }),
    )
    .output(v.intersect([PostgresTriggerSchema, UserDraftOverlaySchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersList: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        path: v.optional(v.string()),
        is_flow: v.optional(v.boolean()),
        path_start: v.optional(v.string()),
        label: v.optional(v.string()),
        include_draft_only: v.optional(v.boolean()),
      }),
    )
    .output(v.array(PostgresTriggerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersExistsPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspacePostgresTriggersSetmodePath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspacePostgresTriggersTest: t.procedure
    .input(v.object({ workspace: v.string(), database: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceEmailTriggersCreate: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceEmailTriggersUpdatePath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceEmailTriggersDeletePath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceEmailTriggersGetPath: t.procedure
    .input(
      v.object({ workspace: v.string(), path: v.string(), get_draft: v.optional(v.boolean()) }),
    )
    .output(v.intersect([EmailTriggerSchema, UserDraftOverlaySchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceEmailTriggersList: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        path: v.optional(v.string()),
        is_flow: v.optional(v.boolean()),
        path_start: v.optional(v.string()),
        label: v.optional(v.string()),
        include_draft_only: v.optional(v.boolean()),
      }),
    )
    .output(v.array(EmailTriggerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceEmailTriggersExistsPath: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceEmailTriggersLocalPartExists: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        local_part: v.string(),
        workspaced_local_part: v.optional(v.boolean()),
        trigger_path: v.optional(v.string()),
      }),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceEmailTriggersSetmodePath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGroupsList: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(GroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGroupsListnames: t.procedure
    .input(v.object({ workspace: v.string(), only_member_of: v.optional(v.boolean()) }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGroupsCreate: t.procedure
    .input(v.object({ workspace: v.string(), name: v.string(), summary: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGroupsUpdateName: t.procedure
    .input(v.object({ workspace: v.string(), name: v.string(), summary: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceGroupsDeleteName: t.procedure
    .input(v.object({ workspace: v.string(), name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGroupsGetName: t.procedure
    .input(v.object({ workspace: v.string(), name: v.string() }))
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGroupsAdduserName: t.procedure
    .input(v.object({ workspace: v.string(), name: v.string(), username: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGroupsRemoveuserName: t.procedure
    .input(v.object({ workspace: v.string(), name: v.string(), username: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGroupsHistoryGetName: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        name: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceTriggersHistoryList: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        trigger_kind: v.optional(v.string()),
        path: v.optional(v.string()),
      }),
    )
    .output(v.array(TriggerHistoryEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFoldersList: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(FolderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFoldersListnames: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        only_member_of: v.optional(v.boolean()),
      }),
    )
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFoldersCreate: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFoldersUpdateName: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceFoldersDeleteName: t.procedure
    .input(v.object({ workspace: v.string(), name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFoldersGetName: t.procedure
    .input(v.object({ workspace: v.string(), name: v.string() }))
    .output(FolderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFoldersExistsName: t.procedure
    .input(v.object({ workspace: v.string(), name: v.string() }))
    .output(v.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFoldersGetusageName: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFoldersAddownerName: t.procedure
    .input(v.object({ workspace: v.string(), name: v.string(), owner: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFoldersRemoveownerName: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        name: v.string(),
        owner: v.string(),
        write: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFoldersHistoryGetName: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        name: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAccessGet: t.procedure
    .input(v.object({ workspace: v.string(), principal: v.string() }))
    .output(PrincipalAccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAclsGetKindPath: t.procedure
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
    .output(v.record(v.string(), v.boolean()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAclsAddKindPath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAclsRemoveKindPath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceCaptureSetConfig: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        trigger_kind: CaptureTriggerKindSchema,
        path: v.string(),
        is_flow: v.boolean(),
        trigger_config: v.optional(v.object({})),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceCapturePingConfigTriggerKindRunnableKindPath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        trigger_kind: CaptureTriggerKindSchema,
        runnable_kind: v.picklist(['script', 'flow']),
        path: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceCaptureGetConfigsRunnableKindPath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        runnable_kind: v.picklist(['script', 'flow']),
        path: v.string(),
      }),
    )
    .output(v.array(CaptureConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceCaptureListRunnableKindPath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        runnable_kind: v.picklist(['script', 'flow']),
        path: v.string(),
        trigger_kind: v.optional(CaptureTriggerKindSchema),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(CaptureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceCaptureMoveRunnableKindPath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        runnable_kind: v.picklist(['script', 'flow']),
        path: v.string(),
        new_path: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceCaptureId: t.procedure
    .input(v.object({ workspace: v.string(), id: v.pipe(v.number(), v.integer()) }))
    .output(CaptureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceCaptureId: t.procedure
    .input(v.object({ workspace: v.string(), id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFavoritesStar: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        path: v.optional(v.string()),
        favorite_kind: v.optional(
          v.picklist(['flow', 'app', 'script', 'raw_app', 'asset', 'agent']),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFavoritesUnstar: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        path: v.optional(v.string()),
        favorite_kind: v.optional(
          v.picklist(['flow', 'app', 'script', 'raw_app', 'asset', 'agent']),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceInputsHistory: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        runnable_id: v.optional(v.string()),
        runnable_type: v.optional(RunnableTypeSchema),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        args: v.optional(v.string()),
        include_preview: v.optional(v.boolean()),
      }),
    )
    .output(v.array(InputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceInputsJobOrInputIdArgs: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        jobOrInputId: v.string(),
        input: v.optional(v.boolean()),
        allow_large: v.optional(v.boolean()),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceInputsList: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        runnable_id: v.optional(v.string()),
        runnable_type: v.optional(RunnableTypeSchema),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(InputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceInputsCreate: t.procedure
    .input(
      v.pipe(
        v.looseObject({
          workspace: v.string(),
          runnable_id: v.optional(v.string()),
          runnable_type: v.optional(RunnableTypeSchema),
          name: v.string(),
          args: v.object({}),
        }),
        v.check((input) => ['created_by'].every((key) => key in input)),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceInputsUpdate: t.procedure
    .input(
      v.object({ workspace: v.string(), id: v.string(), name: v.string(), is_public: v.boolean() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceInputsDeleteInput: t.procedure
    .input(v.object({ workspace: v.string(), input: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobHelpersDuckdbConnectionSettings: t.procedure
    .input(v.object({ workspace: v.string(), s3_resource: v.optional(S3ResourceSchema) }))
    .output(v.partial(v.object({ connection_settings_str: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobHelpersV2DuckdbConnectionSettings: t.procedure
    .input(v.object({ workspace: v.string(), s3_resource_path: v.optional(v.string()) }))
    .output(
      v.object({
        connection_settings_str: v.string(),
        azure_container_path: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobHelpersPolarsConnectionSettings: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobHelpersV2PolarsConnectionSettings: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobHelpersV2S3ResourceInfo: t.procedure
    .input(v.object({ workspace: v.string(), s3_resource_path: v.optional(v.string()) }))
    .output(S3ResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersV2S3ProxyBucket: t.procedure
    .input(v.object({ workspace: v.string(), storage: v.optional(v.string()) }))
    .output(v.partial(v.object({ bucket: v.nullable(v.string()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersTestConnection: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        storage: v.optional(v.string()),
        s3_resource_path: v.optional(v.string()),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersStorageUsage: t.procedure
    .input(v.object({ workspace: v.string(), refresh: v.optional(v.boolean()) }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersListStoredFiles: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        max_keys: v.pipe(v.number(), v.integer()),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersListStoredFilesPaged: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        prefix: v.optional(v.string()),
        max_keys: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersLoadFileMetadata: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        file_key: v.string(),
        storage: v.optional(v.string()),
        s3_resource_path: v.optional(v.string()),
      }),
    )
    .output(WindmillFileMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersLoadFilePreview: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        file_key: v.string(),
        file_size_in_bytes: v.optional(v.pipe(v.number(), v.integer())),
        file_mime_type: v.optional(v.string()),
        csv_separator: v.optional(v.string()),
        csv_has_header: v.optional(v.boolean()),
        read_bytes_from: v.optional(v.pipe(v.number(), v.integer())),
        read_bytes_length: v.optional(v.pipe(v.number(), v.integer())),
        storage: v.optional(v.string()),
        s3_resource_path: v.optional(v.string()),
      }),
    )
    .output(WindmillFilePreviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersListGitRepoFiles: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        max_keys: v.pipe(v.number(), v.integer()),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersLoadGitRepoFilePreview: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        file_key: v.pipe(
          v.string(),
          v.description('Must follow format gitrepos/{workspace_id}/{resource_path}/...'),
        ),
        file_size_in_bytes: v.optional(v.pipe(v.number(), v.integer())),
        file_mime_type: v.optional(v.string()),
        csv_separator: v.optional(v.string()),
        csv_has_header: v.optional(v.boolean()),
        read_bytes_from: v.optional(v.pipe(v.number(), v.integer())),
        read_bytes_length: v.optional(v.pipe(v.number(), v.integer())),
        storage: v.optional(v.string()),
      }),
    )
    .output(WindmillFilePreviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersLoadGitRepoFileMetadata: t.procedure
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
    .output(WindmillFileMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersCheckS3FolderExists: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersLoadParquetPreviewPath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        offset: v.optional(v.number()),
        limit: v.optional(v.number()),
        sort_col: v.optional(v.string()),
        sort_desc: v.optional(v.boolean()),
        search_col: v.optional(v.string()),
        search_term: v.optional(v.string()),
        storage: v.optional(v.string()),
        s3_resource_path: v.optional(v.string()),
        filters: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersLoadTableCountPath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        search_col: v.optional(v.string()),
        search_term: v.optional(v.string()),
        storage: v.optional(v.string()),
        s3_resource_path: v.optional(v.string()),
        csv_separator: v.optional(v.string()),
        csv_has_header: v.optional(v.boolean()),
        filters: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ count: v.number() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersLoadCsvPreviewPath: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        path: v.string(),
        offset: v.optional(v.number()),
        limit: v.optional(v.number()),
        sort_col: v.optional(v.string()),
        sort_desc: v.optional(v.boolean()),
        search_col: v.optional(v.string()),
        search_term: v.optional(v.string()),
        storage: v.optional(v.string()),
        s3_resource_path: v.optional(v.string()),
        csv_separator: v.optional(v.string()),
        csv_has_header: v.optional(v.boolean()),
        filters: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceJobHelpersDeleteS3File: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        file_key: v.string(),
        storage: v.optional(v.string()),
        s3_resource_path: v.optional(v.string()),
      }),
    )
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersMoveS3File: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        src_file_key: v.string(),
        dest_file_key: v.string(),
        storage: v.optional(v.string()),
        s3_resource_path: v.optional(v.string()),
      }),
    )
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobHelpersUploadS3File: t.procedure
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
    .output(v.object({ file_key: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobHelpersUploadGitRepoFileToInstanceStorage: t.procedure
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
    .output(v.object({ file_key: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersDownloadS3File: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        file_key: v.string(),
        s3_resource_path: v.optional(v.string()),
        resource_type: v.optional(v.string()),
        storage: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersDownloadS3ParquetFileAsCsv: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        file_key: v.string(),
        s3_resource_path: v.optional(v.string()),
        resource_type: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobMetricsGetId: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobMetricsSetProgressId: t.procedure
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
    .output(v.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobMetricsGetProgressId: t.procedure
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
    .output(v.pipe(v.number(), v.integer()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceConcurrencyGroupsListJobs: t.procedure
    .input(
      v.object({
        concurrency_key: v.optional(v.string()),
        row_limit: v.optional(v.number()),
        workspace: v.string(),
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
        running: v.optional(v.boolean()),
        scheduled_for_before_now: v.optional(v.boolean()),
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
        allow_wildcards: v.optional(v.boolean()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        trigger_kind: v.optional(v.string()),
        is_skipped: v.optional(v.boolean()),
        resolved: v.optional(v.boolean()),
        is_flow_step: v.optional(v.boolean()),
        has_null_parent: v.optional(v.boolean()),
        success: v.optional(v.boolean()),
        status: v.optional(v.picklist(['success', 'failure', 'canceled', 'skipped'])),
        all_workspaces: v.optional(v.boolean()),
        is_not_schedule: v.optional(v.boolean()),
      }),
    )
    .output(ExtendedJobsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsList: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 50),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAssetsListByUsages: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsListFavorites: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.array(v.object({ path: v.pipe(v.string(), v.description('The asset path')) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsGraph: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        asset_kinds: v.optional(v.string()),
        folder: v.optional(v.string()),
        dbt_script_hash: v.optional(v.string()),
      }),
    )
    .output(AssetGraphSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsColumnLineage: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        asset_path: v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(1000)),
        dbt_script_hash: v.optional(v.string()),
      }),
    )
    .output(DbtColumnLineageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsMacros: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsPipelines: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsPartitions: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.array(MaterializedPartitionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsDbtResumableId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsDbtResumableScriptPPath: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsDbtGraphId: t.procedure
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
    .output(AssetGraphSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsDbtColumnLineageId: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        asset_path: v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(1000)),
      }),
    )
    .output(DbtColumnLineageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRunProgressId: t.procedure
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
    .output(v.array(AssetProgressSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRunAssetsId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsPartitionsInRange: t.procedure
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
    .output(PartitionsInRangeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsAssetSchemas: t.procedure
    .input(v.object({ workspace: v.string(), path: v.string() }))
    .output(v.array(AssetSchemaVersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceVolumesList: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.array(VolumeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceVolumesStorage: t.procedure
    .input(v.object({ workspace: v.string() }))
    .output(v.nullable(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceVolumesCreate: t.procedure
    .input(v.object({ workspace: v.string(), name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceVolumesDeleteName: t.procedure
    .input(v.object({ workspace: v.string(), name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubPublishDraft: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        folder: v.string(),
        slug: HubProjectSlugSchema,
        name: v.string(),
        summary: v.string(),
        readme: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubScripts: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubFlows: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubApps: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubRawApps: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubRawAppsIdRecording: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        folder: v.string(),
        recording: v.optional(v.object({})),
        project_slug: HubProjectSlugSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubScriptsAskIdRecording: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        ask_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        folder: v.string(),
        recording: v.optional(v.object({})),
        project_slug: HubProjectSlugSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubFlowsFlowIdRecording: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        flow_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        folder: v.string(),
        recording: v.optional(v.object({})),
        project_slug: HubProjectSlugSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubProjectsSlugPipelineRecording: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        slug: HubProjectSlugSchema,
        folder: v.string(),
        recording: v.optional(v.object({})),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubResourceTypes: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        folder: v.string(),
        name: v.string(),
        schema: v.optional(v.object({})),
        description: v.optional(v.string()),
        project_slug: HubProjectSlugSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubResources: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        folder: v.string(),
        resources: v.array(PublishResourceBodySchema),
        project_slug: HubProjectSlugSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubTriggers: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        folder: v.string(),
        triggers: v.array(PublishTriggerBodySchema),
        project_slug: HubProjectSlugSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubMigrations: t.procedure
    .input(
      v.object({
        workspace: v.string(),
        folder: v.string(),
        migrations: v.array(PublishMigrationBodySchema),
        project_slug: HubProjectSlugSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceHubProjectsSlugExport: t.procedure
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
        version: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubProjectsSlugLogo: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubProjectsSlugSubmit: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubProjectsSlugWithdraw: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubProjectsSlugDiscardUpdate: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceHubProjects: t.procedure.input(v.object({ workspace: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWWorkspaceHubProject: t.procedure
    .input(v.object({ workspace: v.string(), folder: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

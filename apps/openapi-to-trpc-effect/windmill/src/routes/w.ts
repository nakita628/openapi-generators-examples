import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue, SchemaTransformation } from 'effect'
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuditLogSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAuditList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          username: Schema.optionalKey(Schema.String),
          operation: Schema.optionalKey(Schema.String),
          operations: Schema.optionalKey(Schema.String),
          exclude_operations: Schema.optionalKey(Schema.String),
          resource: Schema.optionalKey(Schema.String),
          action_kind: Schema.optionalKey(
            Schema.Literals(['Create', 'Update', 'Delete', 'Execute']),
          ),
          before_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          before_id_timestamp: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          all_workspaces: Schema.optionalKey(Schema.Boolean),
          job_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AuditLogSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceTrashList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          item_kind: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TrashItemSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceTrashGetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TrashItemWithDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceTrashRestoreId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceTrashDeleteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceTrashEmpty: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersGetUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, username: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceUsersUpdateUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          username: Schema.String,
          is_admin: Schema.optionalKey(Schema.Boolean),
          operator: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Legacy role selector, true for the `operator` role and false for `developer`.',
            }),
          ),
          role: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The member's workspace role, one of the workspace's roles. Wins over `operator`.",
            }),
          ),
          disabled: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersIsOwnerPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceUsersDeleteUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, username: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersOffboardPreviewUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, username: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OffboardPreviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceUsersOffboardUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          username: Schema.String,
          reassign_to: Schema.String.annotate({
            description: "Target for reassignment: 'u/{username}' or 'f/{folder}'",
          }),
          new_on_behalf_of_user: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required when reassign_to is a folder. The username whose identity will be used as permissioned_as for schedules and triggers.',
            }),
          ),
          delete_user: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Whether to also remove the user from the workspace' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OffboardResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceUsersConvertToGroupUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, username: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetAsSuperadmin: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(WorkspaceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesCreateWorkspaceForkBranch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            workspace: Schema.String,
            id: Schema.String,
            name: Schema.String,
            color: Schema.optionalKey(Schema.String),
            forked_datatables: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  name: Schema.String.annotate({ description: 'Datatable name' }),
                  new_dbname: Schema.String.annotate({
                    description: 'New database name for the fork',
                  }),
                  fork_behavior: Schema.optionalKey(
                    Schema.Literals(['schema_only', 'schema_and_data']).annotate({
                      description:
                        'What the fork request copies into `new_dbname`, which it creates — with the owners and grants of a data table under roles. This server refuses an entry without it; servers predating it expect `new_dbname` created and filled beforehand.',
                    }),
                  ),
                }),
              ),
            ),
            shared_ducklakes: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  "Lake names the fork SHARES with the parent (reads and writes the parent's lake directly). Every lake not listed gets the default isolated fork namespace with read-defer to the parent.",
              }),
            ),
            shared_storages: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  "Workspace storages the fork SHARES with the parent (`_default_` for the primary one): it reads and writes the parent's objects directly. Every storage not listed is isolated: the fork writes under its own prefix and reads through to the parent's objects.",
              }),
            ),
            is_dev_workspace: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Create the fork as a persistent dev workspace (id not required to carry the wm-fork- prefix; at most one per parent)',
              }),
            ),
            lock_prod_deploy: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'When creating a dev workspace, lock the parent (prod) against direct deployment',
              }),
            ),
            lock_prod_forking: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'When creating a dev workspace, prevent forking the parent (prod)',
              }),
            ),
            copy_members: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "Copy the parent's members (users + group memberships) into the fork so the team can work in it",
              }),
            ),
            dev_workspace_label: Schema.optionalKey(
              Schema.Literals([
                'dev',
                'qa',
                'test',
                'uat',
                'staging',
                'demo',
                'sandbox',
                'preprod',
              ]).annotate({
                description:
                  "Environment label for the dev workspace: its badge text and the branch it deploys to. Ignored for non-dev forks. Omitted defaults to 'dev'",
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['parent_workspace_id'].every((key) => key in input))),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String.check(Schema.isUUID()))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesCreateFork: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            workspace: Schema.String,
            background: Schema.optionalKey(Schema.Boolean),
            id: Schema.String,
            name: Schema.String,
            color: Schema.optionalKey(Schema.String),
            forked_datatables: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  name: Schema.String.annotate({ description: 'Datatable name' }),
                  new_dbname: Schema.String.annotate({
                    description: 'New database name for the fork',
                  }),
                  fork_behavior: Schema.optionalKey(
                    Schema.Literals(['schema_only', 'schema_and_data']).annotate({
                      description:
                        'What the fork request copies into `new_dbname`, which it creates — with the owners and grants of a data table under roles. This server refuses an entry without it; servers predating it expect `new_dbname` created and filled beforehand.',
                    }),
                  ),
                }),
              ),
            ),
            shared_ducklakes: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  "Lake names the fork SHARES with the parent (reads and writes the parent's lake directly). Every lake not listed gets the default isolated fork namespace with read-defer to the parent.",
              }),
            ),
            shared_storages: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  "Workspace storages the fork SHARES with the parent (`_default_` for the primary one): it reads and writes the parent's objects directly. Every storage not listed is isolated: the fork writes under its own prefix and reads through to the parent's objects.",
              }),
            ),
            is_dev_workspace: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Create the fork as a persistent dev workspace (id not required to carry the wm-fork- prefix; at most one per parent)',
              }),
            ),
            lock_prod_deploy: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'When creating a dev workspace, lock the parent (prod) against direct deployment',
              }),
            ),
            lock_prod_forking: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'When creating a dev workspace, prevent forking the parent (prod)',
              }),
            ),
            copy_members: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "Copy the parent's members (users + group memberships) into the fork so the team can work in it",
              }),
            ),
            dev_workspace_label: Schema.optionalKey(
              Schema.Literals([
                'dev',
                'qa',
                'test',
                'uat',
                'staging',
                'demo',
                'sandbox',
                'preprod',
              ]).annotate({
                description:
                  "Environment label for the dev workspace: its badge text and the branch it deploys to. Ignored for non-dev forks. Omitted defaults to 'dev'",
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['parent_workspace_id'].every((key) => key in input))),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesForkCreationStatusCreationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          creation_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literals(['running', 'completed', 'failed']),
          step: Schema.optionalKey(
            Schema.String.annotate({ description: 'the part of the copy a running fork is in' }),
          ),
          error: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesAttachDevWorkspace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          dev_workspace_id: Schema.String,
          lock_prod_deploy: Schema.optionalKey(Schema.Boolean),
          lock_prod_forking: Schema.optionalKey(Schema.Boolean),
          dev_workspace_label: Schema.optionalKey(
            Schema.Literals([
              'dev',
              'qa',
              'test',
              'uat',
              'staging',
              'demo',
              'sandbox',
              'preprod',
            ]).annotate({
              description:
                "Environment label; also names the branch the dev workspace deploys to. Omitted defaults to 'dev'",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDetachDevWorkspace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, dev_workspace_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetDevWorkspace: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.NullOr(
          Schema.Struct({
            id: Schema.String,
            name: Schema.String,
            dev_workspace_label: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: "Environment label, e.g. 'dev' or 'staging'; null defaults to 'dev'",
              }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersWhoami: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGithubAppToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, job_token: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGithubAppRepoArchivePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          ref: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGithubAppInstallFromWorkspace: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          source_workspace_id: Schema.String.annotate({
            description: 'The ID of the workspace containing the installation to copy',
          }),
          installation_id: Schema.Number.annotate({
            description: 'The ID of the GitHub installation to copy',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceGithubAppInstallationInstallationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          installation_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGithubAppExportInstallationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          installationId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ jwt_token: Schema.optionalKey(Schema.String) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGithubAppImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, jwt_token: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGitSyncGitlabProjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          base_url: Schema.String.annotate({
            description: 'The GitLab instance, e.g. https://gitlab.com',
          }),
          token: Schema.String.annotate({
            description:
              'A project access token with the api scope, or a group token that reaches the project',
          }),
          search: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Narrow the list to projects matching this text',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GitlabProjectSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGitSyncCredentialOrigin: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          origin: Schema.optionalKey(Schema.Literals(['held', 'borrowed'])),
          provider: Schema.optionalKey(Schema.Literal('gitlab')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGitSyncCredential: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          repo_url: Schema.String.annotate({
            description:
              'The repository the credential is for, and the key it is stored under. It is served for this repository and no other, so repointing a resource elsewhere cannot carry the token along.',
          }),
          token: Schema.String.annotate({ description: 'The access token, as pasted' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGithubAppGhesInstallationCallback: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          installation_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'The GitHub App installation ID from GHES' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesInviteUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          email: Schema.String,
          is_admin: Schema.Boolean,
          operator: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Legacy role selector, true for the `operator` role.',
            }),
          ),
          role: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The workspace role to give, one of the workspace's roles. Wins over `operator`.",
            }),
          ),
          parent_workspace_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesAddUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          email: Schema.String,
          is_admin: Schema.Boolean,
          username: Schema.optionalKey(Schema.String),
          operator: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Legacy role selector, true for the `operator` role.',
            }),
          ),
          role: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The workspace role to give, one of the workspace's roles. Wins over `operator`.",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesCreateServiceAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          username: Schema.String,
          is_admin: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Grant the service account workspace admin. Defaults to false. Cannot be combined with operator=true.',
            }),
          ),
          operator: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Make the service account an operator. Defaults to true for backward compatibility. Set to false to count as a developer (1 seat) instead of 0.5 seat.',
            }),
          ),
          add_to_deployers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Add the service account to the workspace `wm_deployers` group on creation. Recommended when the account will be used as a CLI sync / CI deploy identity so it can deploy on behalf of other users.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceUsersImpersonateServiceAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, username: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceUsersExitImpersonation: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, token: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDeleteInvite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          email: Schema.String,
          is_admin: Schema.Boolean,
          operator: Schema.Boolean,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesArchive: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesLeave: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetWorkspaceName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesChangeWorkspaceName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({ workspace: Schema.String, new_name: Schema.optionalKey(Schema.String) }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['username'].every((key) => key in input))),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesChangeWorkspaceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            workspace: Schema.String,
            new_id: Schema.optionalKey(Schema.String),
            new_name: Schema.optionalKey(Schema.String),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['username'].every((key) => key in input))),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesChangeWorkspaceColor: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, color: Schema.optionalKey(Schema.String) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersWhoisUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, username: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesOperatorSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          runs: Schema.Boolean.annotate({ description: 'Whether operators can view runs' }),
          schedules: Schema.Boolean.annotate({
            description: 'Whether operators can view schedules',
          }),
          resources: Schema.Boolean.annotate({
            description: 'Whether operators can view resources',
          }),
          variables: Schema.Boolean.annotate({
            description: 'Whether operators can view variables',
          }),
          assets: Schema.Boolean.annotate({ description: 'Whether operators can view assets' }),
          audit_logs: Schema.Boolean.annotate({
            description: 'Whether operators can view audit logs',
          }),
          triggers: Schema.Boolean.annotate({ description: 'Whether operators can view triggers' }),
          groups: Schema.Boolean.annotate({
            description: 'Whether operators can view groups page',
          }),
          folders: Schema.Boolean.annotate({
            description: 'Whether operators can view folders page',
          }),
          workers: Schema.Boolean.annotate({
            description: 'Whether operators can view workers page',
          }),
          builder_flows: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether operators can compose flows out of existing runnables (consumes a full seat). Omitting the field leaves the stored value unchanged.',
            }),
          ),
          builder_apps: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether operators can compose full-code apps out of existing runnables (consumes a full seat). Omitting the field leaves the stored value unchanged.',
            }),
          ),
          manage_schedules: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether operators can create, edit and delete schedules. Granted unless withdrawn; omitting the field leaves the stored value unchanged.',
            }),
          ),
          manage_triggers: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether operators can create, edit and delete triggers. Granted unless withdrawn; omitting the field leaves the stored value unchanged.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesRoles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(WorkspaceRolesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesRoleOverrides: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, body: RoleOverridesSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesCompareTargetWorkspaceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, target_workspace_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkspaceComparisonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesSeedFullDiffTargetWorkspaceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, target_workspace_id: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          candidates: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of candidate items the comparison will evaluate',
          }),
          scanned_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesResetDiffTallyForkWorkspaceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, fork_workspace_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesListPendingInvites: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(WorkspaceInviteSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetPublicSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_id: Schema.String,
          slack_name: Schema.optionalKey(Schema.String),
          slack_team_id: Schema.optionalKey(Schema.String),
          teams_team_id: Schema.optionalKey(Schema.String),
          teams_team_name: Schema.optionalKey(Schema.String),
          teams_team_guid: Schema.optionalKey(Schema.String),
          large_file_storage: Schema.optionalKey(LargeFileStorageSchema),
          datatable: Schema.optionalKey(DataTableSettingsSchema),
          deploy_ui: Schema.optionalKey(WorkspaceDeployUISettingsSchema),
          mute_critical_alerts: Schema.optionalKey(Schema.Boolean),
          add_admins_and_developers_to_forks: Schema.Boolean.annotate({
            description:
              'Whether every new fork of this workspace starts with its admins and developers as members, keeping their role.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetSettings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace_id: Schema.optionalKey(Schema.String),
          slack_name: Schema.optionalKey(Schema.String),
          slack_team_id: Schema.optionalKey(Schema.String),
          slack_command_script: Schema.optionalKey(Schema.String),
          slack_oauth_client_id: Schema.optionalKey(Schema.String),
          slack_oauth_client_secret: Schema.optionalKey(Schema.String),
          teams_team_id: Schema.optionalKey(Schema.String),
          teams_command_script: Schema.optionalKey(Schema.String),
          teams_team_name: Schema.optionalKey(Schema.String),
          teams_team_guid: Schema.optionalKey(Schema.String),
          auto_invite: Schema.optionalKey(AutoInviteConfigSchema),
          plan: Schema.optionalKey(Schema.String),
          customer_id: Schema.optionalKey(Schema.String),
          webhook: Schema.optionalKey(Schema.String),
          webhook_events: Schema.optionalKey(
            Schema.Array(WorkspaceWebhookEventTypeSchema).annotate({
              description: 'event types the webhook is sent; absent sends every event',
            }),
          ),
          ai_config: Schema.optionalKey(AIConfigSchema),
          error_handler: Schema.optionalKey(ErrorHandlerConfigSchema),
          success_handler: Schema.optionalKey(SuccessHandlerConfigSchema),
          variable_expiration_handler: Schema.optionalKey(VariableExpirationHandlerConfigSchema),
          large_file_storage: Schema.optionalKey(LargeFileStorageSchema),
          ducklake: Schema.optionalKey(DucklakeSettingsSchema),
          dbt_warehouses: Schema.optionalKey(DbtWarehousesSchema),
          datatable: Schema.optionalKey(DataTableSettingsSchema),
          git_sync: Schema.optionalKey(WorkspaceGitSyncSettingsSchema),
          deploy_ui: Schema.optionalKey(WorkspaceDeployUISettingsSchema),
          default_app: Schema.optionalKey(Schema.String),
          default_scripts: Schema.optionalKey(WorkspaceDefaultScriptsSchema),
          mute_critical_alerts: Schema.optionalKey(Schema.Boolean),
          color: Schema.optionalKey(Schema.String),
          operator_settings: Schema.optionalKey(OperatorSettingsSchema),
          public_app_execution_limit_per_minute: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Rate limit for public app executions per minute per server. NULL or 0 means disabled.',
            }),
          ),
          error_handler_fallback_to_instance_alerts: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Report failed jobs to the instance critical alert channels when no workspace error handler is set.',
            }),
          ),
          guest_jwt_public_key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'PEM public key a guest JWT (`jwt_guest_`) is verified against for this workspace. Mutually exclusive with `guest_jwt_jwks_url`.',
            }),
          ),
          guest_jwt_jwks_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'JWKS URL a guest JWT (`jwt_guest_`) is verified against for this workspace. Mutually exclusive with `guest_jwt_public_key`.',
            }),
          ),
          add_admins_and_developers_to_forks: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether every new fork of this workspace starts with its admins and developers as members, keeping their role.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetDeployTo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ deploy_to: Schema.optionalKey(Schema.String) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceRemoteDeployTarget: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(RemoteDeployStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceRemoteDeployTarget: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          target: Schema.optionalKey(RemoteDeployTargetSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceRemoteDeployConnect: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          token: Schema.String,
          target: RemoteDeployTargetSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemoteDeployConnectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceRemoteDeployDisconnect: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesIsPremium: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesBillableSeats: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          developers: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "Omitted when the seats counted are another workspace's, as they are for a fork resolving to its billing root.",
            }),
          ),
          operators: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "Omitted when the seats counted are another workspace's, as they are for a fork resolving to its billing root.",
            }),
          ),
          service_accounts: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "Enabled service accounts, half a seat each like operators. Omitted when the seats counted are another workspace's, as they are for a fork resolving to its billing root.",
            }),
          ),
          seats: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesPremiumInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          skip_subscription_fetch: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          premium: Schema.Boolean,
          usage: Schema.optionalKey(Schema.Number),
          owner: Schema.String,
          status: Schema.optionalKey(Schema.String),
          is_past_due: Schema.Boolean,
          is_canceled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'the team plan was canceled this month; it stays premium until the month ends, capped at max_tolerated_executions',
            }),
          ),
          max_tolerated_executions: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesThresholdAlert: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          threshold_alert_amount: Schema.optionalKey(Schema.Number),
          last_alert_sent: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesThresholdAlert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          threshold_alert_amount: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesRebuildDependencyMap: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetDependentsImportedPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, imported_path: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DependencyDependentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetImportsImporterPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, importer_path: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesGetDependentsAmounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, body: Schema.Array(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DependentsAmountSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetDependencyMap: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(DependencyMapSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditSlackCommand: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          slack_command_script: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesSlackOauthConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slack_oauth_client_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
          slack_oauth_client_secret: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Masked with *** if set' }),
          ),
          slack_signing_secret: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Masked with *** if set' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesSlackOauthConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          slack_oauth_client_id: Schema.String,
          slack_oauth_client_secret: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceWorkspacesSlackOauthConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesSlackSigningSecret: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          slack_signing_secret: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditTeamsCommand: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          slack_command_script: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesAvailableTeamsIds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          search: Schema.optionalKey(Schema.String),
          next_link: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          teams: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                team_name: Schema.optionalKey(Schema.String),
                team_id: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          total_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total number of teams across all pages',
            }),
          ),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of teams per page (configurable via TEAMS_PER_PAGE env var)',
            }),
          ),
          next_link: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'URL to fetch next page of results. Null if no more pages.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesAvailableTeamsChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, team_id: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channels: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                channel_name: Schema.optionalKey(Schema.String),
                channel_id: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          total_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesConnectTeams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          team_id: Schema.optionalKey(Schema.String),
          team_name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesConnectSlack: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          bot_token: Schema.String.annotate({
            description: 'xoxb-... bot token obtained at api.slack.com/apps',
          }),
          team_id: Schema.String,
          team_name: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesRunSlackMessageTestJob: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          hub_script_path: Schema.optionalKey(Schema.String),
          channel: Schema.optionalKey(Schema.String),
          test_msg: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ job_uuid: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesRunTeamsMessageTestJob: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          hub_script_path: Schema.optionalKey(Schema.String),
          channel: Schema.optionalKey(Schema.String),
          test_msg: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ job_uuid: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditAutoInvite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          operator: Schema.optionalKey(Schema.Boolean),
          role: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The workspace role to give, one of the workspace's roles. Wins over `operator`.",
            }),
          ),
          invite_all: Schema.optionalKey(Schema.Boolean),
          auto_add: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditInstanceGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          groups: Schema.optionalKey(Schema.Array(Schema.String)),
          roles: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditWebhook: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          webhook: Schema.optionalKey(
            Schema.String.annotate({
              description: 'the URL to POST events to. Omitted or empty removes the webhook.',
            }),
          ),
          events: Schema.optionalKey(
            Schema.NullOr(Schema.Array(WorkspaceWebhookEventTypeSchema)).annotate({
              description:
                'event types to send, at least one. Omitted keeps the stored filter, null sends every event.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditCopilotConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          providers: Schema.optionalKey(Schema.Record(Schema.String, AIProviderConfigSchema)),
          default_model: Schema.optionalKey(AIProviderModelSchema),
          metadata_model: Schema.optionalKey(AIProviderModelSchema),
          code_completion_model: Schema.optionalKey(AIProviderModelSchema),
          custom_prompts: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          max_tokens_per_model: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2000000),
              ),
            ),
          ),
          free_tier: Schema.optionalKey(FreeTierInfoSchema),
          model_pricing: Schema.optionalKey(Schema.Record(Schema.String, ModelPriceOverrideSchema)),
          context_window_per_model: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1024),
                Schema.isLessThanOrEqualTo(10000000),
              ),
            ).annotate({
              description:
                'Context window in tokens per `provider:model`, overriding the built-in table the AI chat uses to decide when to compact its history.',
            }),
          ),
          copilot_disabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Hides the Windmill AI assistant (chat, sessions, code generation, completion, fixes) from the workspace UI. Read from the workspace's own settings even when the providers served fall back to the instance config. AI agent steps and the AI sandbox in flows are unaffected.",
            }),
          ),
          sessions_storage_disabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Stops browsers from backing their AI sessions up to the workspace's object storage. Read from the workspace's own settings like `copilot_disabled`.",
            }),
          ),
          sessions_retention_days: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(3650),
            ).annotate({
              description:
                "The server deletes the backup of a session no push has reached for this many days. Unset keeps backups until the user deletes the session. Read from the workspace's own settings like `copilot_disabled`.",
            }),
          ),
          web_search: Schema.optionalKey(AIWebSearchConfigSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          effective_ai_config: AIConfigSchema,
          has_instance_ai_config: Schema.Boolean,
          uses_instance_ai_config: Schema.Boolean,
          instance_ai_summary: Schema.optionalKey(InstanceAISummarySchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesSettingsDocument: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          secrets: Schema.optionalKey(Schema.Literals(['redacted', 'encrypted'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesSettingsDocument: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          document: Schema.Unknown.annotate({
            description:
              'The settings to apply, in the layout of the document. A secret given as `__SENSITIVE_AND_UNCHANGED__` keeps its stored value; one prefixed with `$encrypted:` is decrypted with the workspace key.',
          }),
          replace: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Clear the settings `wmill sync push` clears when settings.yaml omits them. Otherwise a setting the document omits is left as it is.',
            }),
          ),
          dry_run: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Only compute the changes, without applying them.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          changes: Schema.Array(
            Schema.Struct({ key: Schema.String, before: Schema.Unknown, after: Schema.Unknown }),
          ),
          applied: Schema.Boolean,
          warnings: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetCopilotSettingsState: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          has_instance_ai_config: Schema.Boolean,
          uses_instance_ai_config: Schema.Boolean,
          instance_ai_summary: Schema.optionalKey(InstanceAISummarySchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetCopilotInfo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(AIConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditErrorHandler: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, body: EditErrorHandlerSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditVariableExpirationHandler: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Path to the variable expiration handler script or flow',
            }),
          ),
          extra_args: Schema.optionalKey(ScriptArgsSchema),
          muted_on_user_path: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Do not run the handler for variables on a personal (u/) path',
            }),
          ),
          notify_before_secs: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description:
                "How long before a variable's value expires the handler runs. 1 day when omitted.",
            }),
          ),
          remind_every_secs: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description:
                'Run the handler again at this interval until the value expires. No reminders when omitted or 0.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditSuccessHandler: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, body: EditSuccessHandlerSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditLargeFileStorageConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          large_file_storage: Schema.optionalKey(LargeFileStorageSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditDbtWarehouses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          dbt_warehouses: Schema.optionalKey(DbtWarehousesSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDbtRunProgress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          body: Schema.Array(
            Schema.Struct({
              asset_path: Schema.String,
              status: Schema.String,
              row_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              error: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceDbtWarehouseName: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, name: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(DbtWarehouseConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceDbtWarehouseExistsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, name: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesListDucklakes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceDataMetricsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          table: Schema.optionalKey(Schema.String),
          path_prefix: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cursor_table: Schema.optionalKey(Schema.String),
          cursor_kind: Schema.optionalKey(Schema.String),
          cursor_name: Schema.optionalKey(Schema.String),
          cursor_script: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metrics: Schema.Array(DataMetricSchema),
          next_cursor: Schema.optionalKey(
            Schema.Struct({
              table_path: Schema.String,
              kind: Schema.String,
              name: Schema.String,
              script_path: Schema.String,
            }).annotate({
              description:
                'Present when more rows may follow: pass its fields back as the `cursor_*` params. Absent means the catalog is exhausted.\n',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesListDatatables: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            name: Schema.String,
            resource_type: Schema.Literals(['postgres', 'instance', 'external_instance']),
            resource_path: Schema.String,
            governing_workspace_id: Schema.optionalKey(Schema.String),
            database_workspace_id: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The workspace owning the database this entry points at, when it is not this workspace.',
              }),
            ),
            permissioned: Schema.Boolean,
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesDatatablePermissionsDatatableName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, datatable_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatatablePermissionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDatatablePermissionsDatatableName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          datatable_name: Schema.String,
          permissioned: Schema.Boolean,
          default_role: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The id of one of `roles`, `admin` (the default), or `$none` for no default role: a connection that names no role then holds its viewer's roles only.",
            }),
          ),
          roles: Schema.optionalKey(Schema.Array(DatatableRoleTenantsSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesDatatableAclDatatableName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          datatable_name: Schema.String,
          kind: Schema.Literals(['database', 'schema', 'table']),
          schema: Schema.optionalKey(Schema.String),
          table: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatatableAclInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDatatableAclDatatableNamePlan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          datatable_name: Schema.String,
          target: AclTargetSchema,
          change: AclChangeSchema,
          statements: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The statements the plan showed. Required to apply, which plans again and refuses if the result differs.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AclPlanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDatatableAclDatatableNameApply: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          datatable_name: Schema.String,
          target: AclTargetSchema,
          change: AclChangeSchema,
          statements: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The statements the plan showed. Required to apply, which plans again and refuses if the result differs.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesDatatableUsableRolesDatatableName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, datatable_name: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          permissioned: Schema.Boolean,
          roles: Schema.Array(Schema.String),
          default_role: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesListDatatableSchemas: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(DataTableSchemaSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesTestDatatableConnectionDatatableName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, datatable_name: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.String,
          schema: Schema.NullOr(Schema.String),
          can_create_table: Schema.Boolean,
          can_create_schema: Schema.Boolean,
          migrations_table_exists: Schema.Boolean,
          suggested_grants: Schema.Array(Schema.String),
          suggested_search_path: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesListDatatableTables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          datatable_name: Schema.optionalKey(Schema.String),
          role_for: Schema.optionalKey(Schema.String),
          role: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DataTableTablesSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetDatatableTableSchema: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          datatable_name: Schema.String,
          schema_name: Schema.String,
          table_name: Schema.String,
          role: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DataTableTableSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditDucklakeConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, settings: DucklakeSettingsSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditDatatableConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          settings: DataTableSettingsSchema,
          renames: Schema.optionalKey(
            Schema.Array(Schema.Struct({ from: Schema.String, to: Schema.String })).annotate({
              description: 'data tables renamed in this save, so their migrations cascade',
            }),
          ),
          deleted_datatables: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'data tables removed in this save, so their migrations are deleted',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stranded_references: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({ workspace_id: Schema.String, datatable: Schema.String }),
            ).annotate({
              description:
                'Data tables in other workspaces that were governed by one this save deleted and no longer resolve.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesRunDatatableMigrationsDatatableName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          datatable_name: Schema.String,
          up_to: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          only: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          schema: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          applied: Schema.Array(
            Schema.Struct({
              version: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              name: Schema.String,
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesRollbackDatatableMigrationsDatatableName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          datatable_name: Schema.String,
          only: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rolled_back: Schema.Array(
            Schema.Struct({
              version: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              name: Schema.String,
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesListDatatableMigrations: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(DatatableMigrationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesDatatableMigrationsStatusDatatableName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, datatable_name: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.Boolean,
          migrations: Schema.Array(DatatableMigrationWithStatusSchema),
          error: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEnableDatatableMigrationsDatatableName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, datatable_name: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDisableDatatableMigrationsDatatableName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, datatable_name: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesCreateDatatableMigrationDatatableName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          datatable_name: Schema.String,
          name: Schema.String,
          code_up: Schema.String,
          code_down: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatatableMigrationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceWorkspacesDeleteDatatableMigrationDatatableNameTimestamp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          datatable_name: Schema.String,
          timestamp: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesUpsertDatatableMigrationDatatableName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          datatable_name: Schema.String,
          timestamp: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          name: Schema.String,
          code_up: Schema.String,
          code_down: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesGenerateInitialDatatableMigrationDatatableName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, datatable_name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DatatableMigrationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesCreatePgDatabase: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          source: Schema.String.annotate({
            description:
              "Datatable source to determine connection info: 'datatable://name' or '$res:path'",
          }),
          target_dbname: Schema.String.annotate({ description: 'Name for the new database' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDropForkedDatatableDatabases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, datatable_names: Schema.Array(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDropForkedDucklakeNamespaces: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesImportPgDatabase: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          source: Schema.String.annotate({
            description: "Source database: 'datatable://name' or '$res:path'",
          }),
          target: Schema.String.annotate({
            description: "Target database: 'datatable://name' or '$res:path'",
          }),
          target_dbname_override: Schema.optionalKey(
            Schema.String.annotate({ description: 'Override the target database name' }),
          ),
          fork_behavior: Schema.Literals(['schema_only', 'schema_and_data', 'keep_original']),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesExportPgSchema: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          source: Schema.String.annotate({
            description: "Source database: 'datatable://name' or '$res:path'",
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesGetDatatableFullSchema: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          source: Schema.String.annotate({
            description: "Source datatable, e.g. 'datatable://main'",
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(
          Schema.String,
          Schema.Record(
            Schema.String,
            Schema.Struct({
              name: Schema.String,
              columns: Schema.Array(
                Schema.Struct({
                  name: Schema.String,
                  datatype: Schema.String,
                  primary_key: Schema.optionalKey(Schema.Boolean),
                  default_value: Schema.optionalKey(Schema.String),
                  nullable: Schema.optionalKey(Schema.Boolean),
                }),
              ),
              foreign_keys: Schema.Array(
                Schema.Struct({
                  target_table: Schema.optionalKey(Schema.String),
                  columns: Schema.Array(
                    Schema.Struct({
                      source_column: Schema.optionalKey(Schema.String),
                      target_column: Schema.optionalKey(Schema.String),
                    }),
                  ),
                  on_delete: Schema.String,
                  on_update: Schema.String,
                  fk_constraint_name: Schema.optionalKey(Schema.String),
                }),
              ),
              pk_constraint_name: Schema.optionalKey(Schema.String),
            }),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGitSyncEnabled: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.optionalKey(Schema.Boolean),
          reason: Schema.optionalKey(Schema.NullOr(Schema.String)),
          max_repos: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          user_count: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          max_users: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGitSyncDeployMode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, branch: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configured: Schema.Boolean.annotate({
            description: 'At least one git-sync repository is configured.',
          }),
          deploy_on_push: Schema.Boolean.annotate({
            description:
              'True means a `git push` is confirmed to deploy via auto-pull: exactly one licensed, deliverable repository tracks the branch. False is *not confirmed* rather than a definite no — it also covers unlicensed, ambiguous (several repos track it), and conservative false-negatives; determine the deploy path another way (CI `git push`, or `wmill sync push`).',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditGitSyncConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          git_sync_settings: Schema.optionalKey(WorkspaceGitSyncSettingsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditGitSyncRepository: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          git_repo_resource_path: Schema.String.annotate({
            description: 'The resource path of the git repository to update',
          }),
          repository: GitRepositorySettingsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceWorkspacesDeleteGitSyncRepository: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          git_repo_resource_path: Schema.String.annotate({
            description: 'The resource path of the git repository to delete',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditDeployUiConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          deploy_ui_settings: Schema.optionalKey(WorkspaceDeployUISettingsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditDefaultApp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          default_app_path: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditAddAdminsAndDevelopersToForks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          add_admins_and_developers_to_forks: Schema.Boolean,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditGuestJwtKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          public_key: Schema.optionalKey(
            Schema.String.annotate({ description: 'A PEM public key (RS or ES family).' }),
          ),
          jwks_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A JWKS URL whose keys are fetched and refreshed.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGuestUsage: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(GuestUsageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesDefaultScripts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(WorkspaceDefaultScriptsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDefaultScripts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          order: Schema.optionalKey(Schema.Array(Schema.String)),
          hidden: Schema.optionalKey(Schema.Array(Schema.String)),
          default_script_content: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesSetEnvironmentVariable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          name: Schema.String.annotate({
            description:
              'Environment variable name. New names must be a plain JS identifier (matching ^[A-Za-z_$][A-Za-z0-9_$]*$) since the name is spliced into the NativeTS/Bun worker prologue; otherwise the request is rejected with 400. Existing names can still be updated regardless of shape.',
          }),
          value: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesEncryptionKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEncryptionKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          new_key: Schema.String,
          skip_reencrypt: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesDefaultApp: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          default_app_path: Schema.optionalKey(Schema.String),
          default_app_raw: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesUsage: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesUsedTriggers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          http_routes_used: Schema.Boolean,
          websocket_used: Schema.Boolean,
          kafka_used: Schema.Boolean,
          nats_used: Schema.Boolean,
          postgres_used: Schema.Boolean,
          mqtt_used: Schema.Boolean,
          amqp_used: Schema.Boolean,
          gcp_used: Schema.Boolean,
          azure_used: Schema.Boolean,
          sqs_used: Schema.Boolean,
          email_used: Schema.Boolean,
          nextcloud_used: Schema.Boolean,
          google_used: Schema.Boolean,
          github_used: Schema.Boolean,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersList: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersListAddable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          search: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({ email: Schema.String, username: Schema.optionalKey(Schema.String) }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersListUsage: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UserUsageSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersListUsernames: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersUsernameToEmailUsername: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, username: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOidcTokenAudience: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          audience: Schema.String,
          expires_in: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceVariablesCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          already_encrypted: Schema.optionalKey(Schema.Boolean),
          path: Schema.String.annotate({ description: 'The path to the variable' }),
          value: Schema.String.annotate({
            description:
              "The value of the variable. For a secret, `$external:vault://<path>#<key>` stores a reference to an existing secret in the instance's external HashiCorp Vault (path as `vault kv get` takes it) instead of a value; without `#<key>` it reads the whole secret as a JSON object of its fields. It is resolved on each read, only under the path prefixes a superadmin allowed for the workspace, and is returned as-is when the secret is not decrypted.\n",
          }),
          is_secret: Schema.Boolean.annotate({ description: 'Whether the variable is a secret' }),
          description: Schema.String.annotate({ description: 'The description of the variable' }),
          account: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Ignored. A variable is linked to an OAuth account only when `createAccount` creates both.',
              jsonSchemaDeprecated: true,
            }),
          ),
          is_oauth: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the variable is an OAuth variable' }),
          ),
          expires_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "When to garbage-collect the variable. Used for ephemeral secrets; the variable is deleted once this is reached. Not the value's expiry — see value_valid_until.\n",
            }),
          ),
          value_valid_until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "When the value stored in this variable stops working. Triggers the workspace's variable expiration handler ahead of it, by the handler's `notify_before_secs` (1 day by default); never causes the variable to be deleted.\n",
            }),
          ),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
          ws_specific: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceVariablesEncrypt: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, body: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceVariablesExternalSecretPrefixes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceVariablesDeletePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceVariablesDeleteBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, paths: Schema.Array(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceVariablesUpdatePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          already_encrypted: Schema.optionalKey(Schema.Boolean),
          value: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The new value of the variable. Accepts an `$external:vault://<path>[#<key>]` reference for a secret, as in CreateVariable.',
            }),
          ),
          is_secret: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the variable is a secret' }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The new description of the variable' }),
          ),
          value_valid_until: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                "When the value stored in this variable stops working. Omit to leave it unchanged; send null to clear it. Changing it re-arms the workspace's variable expiration handler.\n",
            }),
          ),
          unlink_account: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Detach the OAuth account the variable refreshes through, deleting it when no other variable uses it.',
            }),
          ),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
          ws_specific: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceVariablesGetPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          decrypt_secret: Schema.optionalKey(Schema.Boolean),
          include_encrypted: Schema.optionalKey(Schema.Boolean),
          get_draft: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = ListableVariableSchema
          const M1 = UserDraftOverlaySchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceVariablesGetValuePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          allow_cache: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceVariablesExistsPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceVariablesList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path_start: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          value: Schema.optionalKey(Schema.String),
          broad_filter: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          label: Schema.optionalKey(Schema.String),
          include_draft_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ListableVariableSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceVariablesListContextual: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ContextualVariableSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetSecondaryStorageNames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          include_default: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesCriticalAlerts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ description: 'The page number to retrieve (minimum value is 1)' }),
          page_size: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ description: 'Number of alerts per page (maximum is 100)' }),
          acknowledged: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Filter by acknowledgment status; true for acknowledged, false for unacknowledged, and omit for all alerts',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alerts: Schema.optionalKey(Schema.Array(CriticalAlertSchema)),
          total_rows: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total number of rows matching the query.',
              jsonSchemaExamples: [100],
            }),
          ),
          total_pages: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total number of pages based on the page size.',
              jsonSchemaExamples: [10],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesCriticalAlertsIdAcknowledge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({ jsonSchemaExamples: ['Critical alert acknowledged'] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesCriticalAlertsAcknowledgeAll: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({
          jsonSchemaExamples: ['All unacknowledged critical alerts acknowledged'],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesCriticalAlertsMute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          mute_critical_alerts: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether critical alerts should be muted.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'Updated mute critical alert UI settings for workspace: workspace_id',
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesProtectionRules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ProtectionRulesetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesProtectionRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          name: Schema.String.annotate({
            description: 'Unique name for the protection rule',
            jsonSchemaExamples: ['Production Protection'],
          }),
          rules: ProtectionRulesSchema,
          bypass_groups: RuleBypasserGroupsSchema,
          bypass_users: RuleBypasserUsersSchema,
          fork_role_mapping: Schema.optionalKey(ForkRoleMappingSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesPasswordLoginMembers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            username: Schema.String,
            email: Schema.String,
            groups: Schema.Array(Schema.String),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesProtectionRulesRuleName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          rule_name: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'New name for the rule. Omit, or pass the current name, to leave it unchanged. The reserved `dev_workspace_lock` rule cannot be renamed, nor can another rule be renamed onto it.',
            }),
          ),
          rules: ProtectionRulesSchema,
          bypass_groups: RuleBypasserGroupsSchema,
          bypass_users: RuleBypasserUsersSchema,
          fork_role_mapping: Schema.optionalKey(ForkRoleMappingSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceWorkspacesProtectionRulesRuleName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, rule_name: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceDeploymentRequestEligibleDeployers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(DeploymentRequestEligibleDeployerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceDeploymentRequestOpen: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.NullOr(DeploymentRequestSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDeploymentRequest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          assignees: Schema.Array(Schema.String).annotate({
            description: 'Usernames in the parent workspace. Must be admin or wm_deployers.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeploymentRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDeploymentRequestIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDeploymentRequestIdCloseMerged: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDeploymentRequestIdComment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          body: Schema.String,
          parent_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
          anchor_kind: Schema.optionalKey(Schema.NullOr(Schema.String)),
          anchor_path: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeploymentRequestCommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesLogFeatureUsage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          events: Schema.Array(
            Schema.Struct({
              feature: Schema.String,
              kind: Schema.String,
              key: Schema.optionalKey(Schema.String),
              entity_id: Schema.optionalKey(Schema.String),
              value: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesCloudQuotas: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scripts: QuotaInfoSchema,
          flows: QuotaInfoSchema,
          apps: QuotaInfoSchema,
          variables: QuotaInfoSchema,
          resources: QuotaInfoSchema,
          forks: QuotaInfoSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesPruneVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          resource_type: Schema.Literals(['scripts', 'flows', 'apps', 'resources']),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ pruned: Schema.Number.check(Schema.isInt()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesListWsSpecific: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.Struct({ item_kind: Schema.String, path: Schema.String })),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesListWsSpecificVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          kind: Schema.Literals(['resource', 'variable']),
          path: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesSetWsSpecific: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          item_kind: Schema.Literals(['resource', 'variable']),
          path: Schema.String,
          value: Schema.Boolean,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesPublicAppRateLimit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          public_app_execution_limit_per_minute: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Rate limit for public app executions per minute per server. NULL or 0 to disable.',
              jsonSchemaExamples: [100],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.String.annotate({
          jsonSchemaExamples: ['Updated public app rate limit for workspace: workspace_id'],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOauthConnectSlackCallback: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, code: Schema.String, state: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOauthCreateAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          refresh_token: Schema.String.annotate({
            description:
              'OAuth refresh token. For authorization_code flow, this contains the actual refresh token. For client_credentials flow, this must be set to an empty string.',
          }),
          expires_in: Schema.Number.check(Schema.isInt()),
          client: Schema.String,
          grant_type: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('authorization_code')),
          ),
          cc_client_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'OAuth client ID for resource-level credentials (client_credentials flow only)',
            }),
          ),
          cc_client_secret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'OAuth client secret for resource-level credentials (client_credentials flow only)',
            }),
          ),
          cc_instance: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Instance name for built-in providers whose client-credentials token URL is instance-templated; substituted into the fixed-host registry template server-side (client_credentials flow only). The token URL is never caller-supplied.',
            }),
          ),
          cc_token_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Bring-your-own token endpoint override (client_credentials flow only). Only honored together with cc_client_id/cc_client_secret and mutually exclusive with cc_instance; ignored/rejected on the shared-instance path.',
            }),
          ),
          mcp_server_url: Schema.optionalKey(
            Schema.String.annotate({ description: 'MCP server URL for MCP OAuth token refresh' }),
          ),
          scopes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'OAuth scopes to use for token refresh. Overrides instance-level scopes.',
            }),
          ),
          variable: Schema.optionalKey(
            CreateVariableSchema.annotate({
              description:
                "The variable holding this account's access token. It is created with the account, in one transaction and with the same checks as createVariable, and linked to it so it refreshes through it.",
            }),
          ),
          is_workspace_integration: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Issued by the workspace's own OAuth app, with `client` naming its service (google, github, nextcloud).",
            }),
          ),
          replace: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Reconnect: swap the token and account of the existing variable at variable.path in place, keeping its sharing and description.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOauthConnectClientCredentialsClient: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          client: Schema.String,
          scopes: Schema.optionalKey(Schema.Array(Schema.String)),
          cc_client_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "OAuth client ID. Omit to use the credentials configured on the provider's instance OAuth entry.",
            }),
          ),
          cc_client_secret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "OAuth client secret. Omit to use the credentials configured on the provider's instance OAuth entry.",
            }),
          ),
          cc_instance: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Instance name for built-in providers whose client-credentials token URL is instance-templated; substituted into the fixed-host registry template server-side. The token URL is never caller-supplied.',
            }),
          ),
          cc_token_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Bring-your-own token endpoint override. Only honored together with cc_client_id/cc_client_secret and mutually exclusive with cc_instance; rejected on the shared-instance path.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOauthRefreshTokenId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.Number.check(Schema.isInt()),
          path: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOauthDisconnectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOauthDisconnectSlack: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOauthDisconnectTeams: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          update_if_exists: Schema.optionalKey(Schema.Boolean),
          skip_ci_tests: Schema.optionalKey(Schema.Boolean),
          path: Schema.String.annotate({ description: 'The path to the resource' }),
          value: Schema.Unknown,
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description of the resource' }),
          ),
          resource_type: Schema.String.annotate({
            description: 'The resource_type associated with the resource',
          }),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
          ws_specific: Schema.optionalKey(Schema.Boolean),
          preserve_on_behalf_of: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "ai_agent only. Keep the identity `value.on_behalf_of` names (`u/<username>`, `g/<group>`) rather than the caller's own. Honoured for admins and members of wm_deployers; otherwise every write of an agent sets it to the caller.",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceResourcesDeletePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceResourcesDeleteBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, paths: Schema.Array(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesUpdatePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          skip_ci_tests: Schema.optionalKey(Schema.Boolean),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The new description of the resource' }),
          ),
          value: Schema.optionalKey(Schema.Unknown),
          resource_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The new resource_type to be associated with the resource',
            }),
          ),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
          ws_specific: Schema.optionalKey(Schema.Boolean),
          preserve_on_behalf_of: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "ai_agent only. Keep the identity `value.on_behalf_of` names (`u/<username>`, `g/<group>`) rather than the caller's own. Honoured for admins and members of wm_deployers; otherwise every write of an agent sets it to the caller.",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesUpdateValuePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          value: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesHistoryPPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ versions: Schema.Array(ResourceVersionSchema), versioned: Schema.Boolean }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceResourcesHistoryPPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesHistoryVId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = ResourceVersionSchema
          const M1 = Schema.Struct({
            value: Schema.optionalKey(Schema.Unknown),
            missing_references: Schema.Array(Schema.String),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesHistoryRestoreVId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesGetPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          get_draft: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = ListableResourceSchema
          const M1 = UserDraftOverlaySchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesGetValueInterpolatedPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          job_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          allow_cache: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesGetValuePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesGitCommitHashPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          git_ssh_identity: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          commit_hash: Schema.String.annotate({
            description: 'Latest commit hash from git ls-remote',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesExistsPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          resource_type: Schema.optionalKey(Schema.String),
          resource_type_exclude: Schema.optionalKey(Schema.String),
          path_start: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          value: Schema.optionalKey(Schema.String),
          broad_filter: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          include_draft_only: Schema.optionalKey(Schema.Boolean),
          starred_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ListableResourceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesListSearch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            path: Schema.String,
            value: Schema.String.annotate({
              description:
                'pretty-printed JSON rendering of the resource value, capped at 4000 characters — a search preview, not the value itself (use get_value for that)',
            }),
            truncated: Schema.Boolean.annotate({
              description: 'whether value was cut short by that cap',
            }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesMcpToolsPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            name: Schema.String,
            description: Schema.optionalKey(Schema.String),
            inputSchema: Schema.Struct({}),
            annotations: Schema.optionalKey(
              Schema.Struct({
                title: Schema.optionalKey(Schema.String),
                readOnlyHint: Schema.optionalKey(Schema.Boolean),
                destructiveHint: Schema.optionalKey(Schema.Boolean),
                idempotentHint: Schema.optionalKey(Schema.Boolean),
                openWorldHint: Schema.optionalKey(Schema.Boolean),
              }),
            ),
          }),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesMcpCallToolPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          tool: Schema.String,
          arguments: Schema.optionalKey(Schema.Struct({})),
          read_only: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "set when the caller ran the tool without asking the user to\nconfirm it; the call is refused unless the server's live\nlisting marks the tool read-only\n",
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          content: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
          structuredContent: Schema.optionalKey(Schema.Struct({})),
          isError: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesListNamesName: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, name: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.Struct({ name: Schema.String, path: Schema.String })),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesTypeCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          workspace_id: Schema.optionalKey(Schema.String),
          name: Schema.String,
          schema: Schema.optionalKey(Schema.Unknown),
          description: Schema.optionalKey(Schema.String),
          created_by: Schema.optionalKey(Schema.String),
          edited_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          format_extension: Schema.optionalKey(Schema.String),
          is_fileset: Schema.optionalKey(Schema.Boolean),
          display_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name the product goes by, e.g. "Google Sheets" for gsheets. Absent where nobody named the type.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesFileResourceTypeToFileExtMap: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(
          Schema.String,
          Schema.Struct({
            format_extension: Schema.optionalKey(Schema.NullOr(Schema.String)),
            is_fileset: Schema.optionalKey(Schema.Boolean),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceResourcesTypeDeletePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesTypeUpdatePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          schema: Schema.optionalKey(Schema.Unknown),
          description: Schema.optionalKey(Schema.String),
          is_fileset: Schema.optionalKey(Schema.Boolean),
          format_extension: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'File extension for a type whose value is one file rather than a set of fields. Omit to leave it unchanged; send null to clear it.',
            }),
          ),
          display_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The name the product goes by. Omit to leave it unchanged; send null to clear it.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesTypeGetPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ResourceTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesTypeExistsPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesTypeList: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ResourceTypeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesTypeListnames: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesTypeResourceCounts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            resource_type: Schema.String,
            count: Schema.Number.check(Schema.isInt()),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesTypeHubInfo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            name: Schema.String,
            app: Schema.String.annotate({
              description:
                'the integration the resource type belongs to, which is not always its own name',
            }),
            picks: Schema.Number.check(Schema.isInt()),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesTypeHubPickName: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, name: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.Boolean })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNpmProxyConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ registry_configured: Schema.Boolean })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNpmProxyMetadataPackage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, package: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tags: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          versions: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNpmProxyResolvePackage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          package: Schema.String,
          tag: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ version: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNpmProxyFiletreePackageVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, package: Schema.String, version: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          default: Schema.optionalKey(Schema.String),
          files: Schema.optionalKey(
            Schema.Array(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNpmProxyFilePackageVersionFilepath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          package: Schema.String,
          version: Schema.String,
          filepath: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNpmProxyTarballPackageVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, package: Schema.String, version: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceEmbeddingsQueryResourceTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          text: Schema.String,
          limit: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            name: Schema.String,
            score: Schema.Number,
            schema: Schema.optionalKey(Schema.Unknown),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsListSearch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.Struct({ path: Schema.String, content: Schema.String })),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          order_desc: Schema.optionalKey(Schema.Boolean),
          created_by: Schema.optionalKey(Schema.String),
          path_start: Schema.optionalKey(Schema.String),
          path_exact: Schema.optionalKey(Schema.String),
          first_parent_hash: Schema.optionalKey(Schema.String),
          last_parent_hash: Schema.optionalKey(Schema.String),
          parent_hash: Schema.optionalKey(Schema.String),
          show_archived: Schema.optionalKey(Schema.Boolean),
          include_without_main: Schema.optionalKey(Schema.Boolean),
          include_draft_only: Schema.optionalKey(Schema.Boolean),
          is_template: Schema.optionalKey(Schema.Boolean),
          kinds: Schema.optionalKey(Schema.String),
          starred_only: Schema.optionalKey(Schema.Boolean),
          with_deployment_msg: Schema.optionalKey(Schema.Boolean),
          languages: Schema.optionalKey(Schema.String),
          without_description: Schema.optionalKey(Schema.Boolean),
          dedicated_worker: Schema.optionalKey(Schema.Boolean),
          label: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ListableScriptSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsListPaths: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceDraftsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          all_users: Schema.optionalKey(Schema.Boolean),
          compare_to_workspace: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            kind: UserDraftItemKindSchema,
            path: Schema.String,
            summary: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "Best-effort, read from the draft JSON's `summary` field when the editor shape carries one, or its `description` for an agent's draft.",
              }),
            ),
            draft_path: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "User-typed friendly path from the draft JSON's `draft_path`, when set and different from the storage path (e.g. a never-deployed item parked at `u/{user}/draft_{uuid}`).",
              }),
            ),
            resource_type: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "A `resource` draft's type, the deployed row's when there is one, else the one the draft names. `ai_agent` marks an agent's draft.",
              }),
            ),
            draft_only: Schema.Boolean.annotate({
              description:
                'No deployed counterpart exists at this path — the draft is the whole item.',
            }),
            legacy_draft: Schema.Boolean.annotate({
              description:
                'The listed draft is a legacy workspace-level row (email NULL) predating the per-user drafts migration. Only true when no per-user draft exists at this path.',
            }),
            created_at: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            can_write: Schema.Boolean.annotate({
              description:
                'Whether the current user may deploy/discard this draft (same check the deploy/discard endpoints enforce).',
            }),
            mine: Schema.Boolean.annotate({
              description:
                "The row belongs to the current user (own draft or the legacy no-owner row) and is therefore actionable. Always true in the default listing; with `all_users=true`, other users' rows are false (view-only).",
            }),
            unchanged_from_parent: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "Only present when `compare_to_workspace` was passed. True when this draft is identical to the parent's draft at the same path/kind/owner (cloned in on fork and never edited here).",
              }),
            ),
            draft_users: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({ username: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
              ).annotate({
                description:
                  "Draft authors at this (path, kind) — the legacy NULL-email row surfaced as a null username.\nPopulated only for the shared full-page-editor kinds (script/flow/app/raw_app); omitted for\ndrawer kinds, which keep their drafts private. Feeds the Draft badge's owner-avatar circles.\n",
              }),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceDraftsGetKindPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          kind: UserDraftItemKindSchema,
          path: Schema.String,
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.Unknown,
          created_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceDraftsGetOwnKindPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          kind: UserDraftItemKindSchema,
          path: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.NullOr(
          Schema.Struct({
            value: Schema.Unknown,
            created_at: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDraftsUpdateKindPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          kind: UserDraftItemKindSchema,
          path: Schema.String,
          value: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({
              description:
                'Draft content to save. `null` (or omitted) signals a delete — the row is removed under the same conflict rules.',
            }),
          ),
          last_sync: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Server timestamp of the client's last known sync for this draft. Omit on first save.",
            }),
          ),
          force: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Skip the conflict check and overwrite the server copy.',
            }),
          ),
          legacy: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Delete-only. Target the legacy workspace-level row (email NULL) instead of the current user's row. Used to discard a legacy draft from the review page.",
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                "Upsert-only override for the stored creation timestamp. Normal saves omit it (stamped server-side); the localStorage→DB migration passes the draft's original write time so migrated drafts keep their age.",
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literals(['saved', 'conflict']),
          current_timestamp: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          path: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '`saved` only, upsert or delete: where the write landed. Differs from the URL path when the item had moved away from it; the editor follows it there. Absent when a delete found nothing to remove and the caller cannot read the path it moved to.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDraftsDeleteForUserKindPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          kind: UserDraftItemKindSchema,
          path: Schema.String,
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDraftsMoveKindPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          kind: Schema.Literals(['script', 'flow', 'app', 'raw_app']),
          path: Schema.String,
          new_path: Schema.String,
          summary: Schema.optionalKey(
            Schema.String.annotate({ description: "Also restate the draft's summary." }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDraftsTransfer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          target_workspace: Schema.optionalKey(Schema.String),
          items: Schema.Array(DraftItemRefSchema),
          remove_from_source: Schema.optionalKey(Schema.Boolean),
          replace_existing: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Overwrite the user's own drafts of `items` already in the target instead of returning them as conflicts.",
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          copied: Schema.Array(DraftItemRefSchema),
          removed: Schema.Array(DraftItemRefSchema),
          conflicts: Schema.Array(DraftItemRefSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDraftsMigrateLegacyKindPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          kind: UserDraftItemKindSchema,
          path: Schema.String,
          action: Schema.Literals(['delete', 'assign_to_self']).annotate({
            description: 'delete the legacy draft, or take ownership of it.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          skip_ci_tests: Schema.optionalKey(Schema.Boolean),
          path: Schema.String,
          parent_hash: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The hash of the version this one supersedes: deploying with it archives that version and chains the new one onto its history, and a `path` differing from the superseded version's moves the script there.",
            }),
          ),
          auto_parent: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When true, the backend resolves the parent to the current deployed head for this path within the transaction (ignoring parent_hash), instead of failing with a "lineage must be linear" error when the supplied parent_hash is stale.',
            }),
          ),
          summary: Schema.String,
          description: Schema.optionalKey(Schema.String),
          content: Schema.String,
          schema: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                "JSON Schema of the arguments of `main`, which is what a run form and an MCP tool offer. Omitted (or `{}`), it is inferred from `content` for TypeScript, Python, Go, Bash, PowerShell, SQL, GraphQL and Ansible scripts. For other languages, or code that does not parse, a new script gets none. A new version of an existing script also keeps what the previous version's schema says about each argument, or that whole schema when nothing can be inferred. A dbt script always takes its schema from its descriptor, whatever is sent.",
            }),
          ),
          is_template: Schema.optionalKey(Schema.Boolean),
          lock: Schema.optionalKey(Schema.String),
          language: ScriptLangSchema,
          kind: Schema.optionalKey(
            Schema.Literals([
              'script',
              'failure',
              'trigger',
              'command',
              'approval',
              'preprocessor',
            ]),
          ),
          tag: Schema.optionalKey(Schema.String),
          envs: Schema.optionalKey(Schema.Array(Schema.String)),
          concurrent_limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          concurrency_time_window_s: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          on_concurrency_limit: Schema.optionalKey(
            Schema.Literals(['queue', 'fail']).annotate({
              description:
                'What a run does when its concurrency limit is reached when a worker picks it up. `queue` (default) re-queues it to a later slot, `fail` ends it immediately as failed.',
            }),
          ),
          cache_ttl: Schema.optionalKey(Schema.Number),
          cache_ignore_s3_path: Schema.optionalKey(Schema.Boolean),
          dedicated_worker: Schema.optionalKey(Schema.Boolean),
          ws_error_handler_muted: Schema.optionalKey(Schema.Boolean),
          priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          restart_unless_cancelled: Schema.optionalKey(Schema.Boolean),
          timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          delete_after_secs: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "If set, delete the job's args, result and logs after this many seconds following job completion",
            }),
          ),
          deployment_message: Schema.optionalKey(Schema.String),
          concurrency_key: Schema.optionalKey(Schema.String),
          debounce_key: Schema.optionalKey(Schema.String),
          debounce_delay_s: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          debounce_args_to_accumulate: Schema.optionalKey(Schema.Array(Schema.String)),
          max_total_debouncing_time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          max_total_debounces_amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          visible_to_runner_only: Schema.optionalKey(Schema.Boolean),
          auto_kind: Schema.optionalKey(Schema.String),
          codebase: Schema.optionalKey(Schema.String),
          has_preprocessor: Schema.optionalKey(Schema.Boolean),
          on_behalf_of_email: Schema.optionalKey(Schema.String),
          on_behalf_of: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Authorization identity to run as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. Supply this or on_behalf_of_email; when only the address is given it is resolved to the account it names, and an address naming nobody is rejected. A pair that disagrees is rejected.',
            }),
          ),
          preserve_on_behalf_of: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of_email / on_behalf_of pair instead of overwriting it with the caller's own identity.",
            }),
          ),
          assets: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                path: Schema.String,
                kind: AssetKindSchema,
                access_type: Schema.optionalKey(Schema.Literals(['r', 'w', 'rw'])),
                alt_access_type: Schema.optionalKey(Schema.Literals(['r', 'w', 'rw'])),
              }),
            ),
          ),
          modules: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, ScriptModuleSchema)).annotate({
              description: 'Additional script modules keyed by relative file path',
            }),
          ),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
          job_token_scopes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job. Omitting the field keeps the deployed value; null clears it.',
            }),
          ),
          skip_draft_deletion: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When true (set by the CLI / git sync), deploying this script does not delete an existing user draft at the same path.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsUpdatePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          skip_ci_tests: Schema.optionalKey(Schema.Boolean),
          parent_hash: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The hash of the version this one supersedes: deploying with it archives that version and chains the new one onto its history, and a `path` differing from the superseded version's moves the script there.",
            }),
          ),
          auto_parent: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When true, the backend resolves the parent to the current deployed head for this path within the transaction (ignoring parent_hash), instead of failing with a "lineage must be linear" error when the supplied parent_hash is stale.',
            }),
          ),
          summary: Schema.String,
          description: Schema.optionalKey(Schema.String),
          content: Schema.String,
          schema: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                "JSON Schema of the arguments of `main`, which is what a run form and an MCP tool offer. Omitted (or `{}`), it is inferred from `content` for TypeScript, Python, Go, Bash, PowerShell, SQL, GraphQL and Ansible scripts. For other languages, or code that does not parse, a new script gets none. A new version of an existing script also keeps what the previous version's schema says about each argument, or that whole schema when nothing can be inferred. A dbt script always takes its schema from its descriptor, whatever is sent.",
            }),
          ),
          is_template: Schema.optionalKey(Schema.Boolean),
          lock: Schema.optionalKey(Schema.String),
          language: ScriptLangSchema,
          kind: Schema.optionalKey(
            Schema.Literals([
              'script',
              'failure',
              'trigger',
              'command',
              'approval',
              'preprocessor',
            ]),
          ),
          tag: Schema.optionalKey(Schema.String),
          envs: Schema.optionalKey(Schema.Array(Schema.String)),
          concurrent_limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          concurrency_time_window_s: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          on_concurrency_limit: Schema.optionalKey(
            Schema.Literals(['queue', 'fail']).annotate({
              description:
                'What a run does when its concurrency limit is reached when a worker picks it up. `queue` (default) re-queues it to a later slot, `fail` ends it immediately as failed.',
            }),
          ),
          cache_ttl: Schema.optionalKey(Schema.Number),
          cache_ignore_s3_path: Schema.optionalKey(Schema.Boolean),
          dedicated_worker: Schema.optionalKey(Schema.Boolean),
          ws_error_handler_muted: Schema.optionalKey(Schema.Boolean),
          priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          restart_unless_cancelled: Schema.optionalKey(Schema.Boolean),
          timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          delete_after_secs: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "If set, delete the job's args, result and logs after this many seconds following job completion",
            }),
          ),
          deployment_message: Schema.optionalKey(Schema.String),
          concurrency_key: Schema.optionalKey(Schema.String),
          debounce_key: Schema.optionalKey(Schema.String),
          debounce_delay_s: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          debounce_args_to_accumulate: Schema.optionalKey(Schema.Array(Schema.String)),
          max_total_debouncing_time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          max_total_debounces_amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          visible_to_runner_only: Schema.optionalKey(Schema.Boolean),
          auto_kind: Schema.optionalKey(Schema.String),
          codebase: Schema.optionalKey(Schema.String),
          has_preprocessor: Schema.optionalKey(Schema.Boolean),
          on_behalf_of_email: Schema.optionalKey(Schema.String),
          on_behalf_of: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Authorization identity to run as: u/{username}, g/{group}, or a bare email when the username is itself email-shaped. Supply this or on_behalf_of_email; when only the address is given it is resolved to the account it names, and an address naming nobody is rejected. A pair that disagrees is rejected.',
            }),
          ),
          preserve_on_behalf_of: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of_email / on_behalf_of pair instead of overwriting it with the caller's own identity.",
            }),
          ),
          assets: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                path: Schema.String,
                kind: AssetKindSchema,
                access_type: Schema.optionalKey(Schema.Literals(['r', 'w', 'rw'])),
                alt_access_type: Schema.optionalKey(Schema.Literals(['r', 'w', 'rw'])),
              }),
            ),
          ),
          modules: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, ScriptModuleSchema)).annotate({
              description: 'Additional script modules keyed by relative file path',
            }),
          ),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
          job_token_scopes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                'Scopes the token of every job of this runnable is restricted to (domain:action[:resource], e.g. oidc:write). Jobs it starts, flow steps and AI agent tools inherit the restriction. Unset, the job token carries the full permissions of the identity the job runs as; an empty list leaves it no API access beyond its own job. Omitting the field keeps the deployed value; null clears it.',
            }),
          ),
          skip_draft_deletion: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When true (set by the CLI / git sync), deploying this script does not delete an existing user draft at the same path.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsToggleWorkspaceErrorHandlerPPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          muted: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkersCustomTags: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspaceDependenciesCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          workspace_id: Schema.String.annotate({
            description: 'must equal the workspace in the request path',
          }),
          language: ScriptLangSchema,
          name: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          content: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspaceDependenciesArchiveLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          language: ScriptLangSchema,
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspaceDependenciesDeleteLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          language: ScriptLangSchema,
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspaceDependenciesList: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(WorkspaceDependenciesSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspaceDependenciesGetLatestLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          language: ScriptLangSchema,
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkspaceDependenciesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsArchivePPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsArchiveHHash: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, hash: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ScriptSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsDeleteHHash: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, hash: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ScriptSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsDeletePPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          keep_captures: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceScriptsDeleteBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, paths: Schema.Array(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsGetPPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          with_starred_info: Schema.optionalKey(Schema.Boolean),
          get_draft: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = ScriptSchema
          const M1 = UserDraftOverlaySchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsGetTriggersCountPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(TriggersCountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsListTokensPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TruncatedTokenSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsHistoryPPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ScriptHistorySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsListPathsFromWorkspaceRunnablePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsGetLatestVersionPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ScriptHistorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsHistoryUpdateHHashPPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          hash: Schema.String,
          path: Schema.String,
          deployment_msg: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsListDedicatedWithDeps: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            path: Schema.String,
            language: Schema.Literals([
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
            workspace_dep_names: Schema.Array(Schema.String),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsRawPPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsExistsPPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsGetHHash: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          hash: Schema.String,
          with_starred_info: Schema.optionalKey(Schema.Boolean),
          authed: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScriptSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsRawHPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsDeploymentStatusHHash: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, hash: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lock: Schema.optionalKey(Schema.String),
          lock_error_logs: Schema.optionalKey(Schema.String),
          job_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsCiTestResultsKindPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          kind: Schema.Literals(['script', 'flow', 'resource']),
          path: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CiTestResultSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsCiTestResultsBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          items: Schema.Array(
            Schema.Struct({
              path: Schema.String,
              kind: Schema.Literals(['script', 'flow', 'resource']),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Array(CiTestResultSchema))),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsTriggerCiTestsBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          items: Schema.Array(
            Schema.Struct({
              path: Schema.String,
              kind: Schema.Literals(['script', 'flow', 'resource']),
            }),
          ),
          ignore_pending: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pending: Schema.Array(Schema.String),
          job_ids: Schema.Array(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsCheckSchemaContracts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          language: ScriptLangSchema,
          content: Schema.String,
          path: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The script's path. A `// materialize` that names no table writes the\ntable named after the script, so without it such a target is not checked.\n",
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ warnings: Schema.Array(ContractWarningSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsRawTempStore: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, body: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsRawTempDiff: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          scripts: Schema.Record(Schema.String, Schema.String).annotate({
            description: 'map of script path to SHA256 content hash',
          }),
          workspace_deps: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                path: Schema.String.annotate({
                  description: 'CLI path (e.g. dependencies/package.json)',
                }),
                language: ScriptLangSchema,
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'named workspace dependency (null for default)',
                  }),
                ),
                hash: Schema.String.annotate({ description: 'SHA256 content hash' }),
              }),
            ).annotate({ description: 'workspace dependencies to diff' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsListSelectedJobGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          body: Schema.Array(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunPPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          scheduled_for: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          scheduled_in_secs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          skip_preprocessor: Schema.optionalKey(Schema.Boolean),
          parent_job: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          tag: Schema.optionalKey(Schema.String),
          cache_ttl: Schema.optionalKey(Schema.String),
          job_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          retry: Schema.optionalKey(Schema.String),
          invisible_to_owner: Schema.optionalKey(Schema.Boolean),
          body: ScriptArgsSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRunWaitResultPPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          parent_job: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          tag: Schema.optionalKey(Schema.String),
          cache_ttl: Schema.optionalKey(Schema.String),
          job_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          include_header: Schema.optionalKey(Schema.String),
          queue_limit: Schema.optionalKey(Schema.String),
          payload: Schema.optionalKey(Schema.String),
          skip_preprocessor: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunWaitResultPPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          parent_job: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          tag: Schema.optionalKey(Schema.String),
          cache_ttl: Schema.optionalKey(Schema.String),
          job_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          include_header: Schema.optionalKey(Schema.String),
          queue_limit: Schema.optionalKey(Schema.String),
          skip_preprocessor: Schema.optionalKey(Schema.Boolean),
          body: ScriptArgsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunWaitResultFPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          include_header: Schema.optionalKey(Schema.String),
          queue_limit: Schema.optionalKey(Schema.String),
          job_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          skip_preprocessor: Schema.optionalKey(Schema.Boolean),
          memory_id: Schema.optionalKey(Schema.String),
          take_over: Schema.optionalKey(Schema.Boolean),
          body: ScriptArgsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRunWaitResultFvVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          version: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          include_header: Schema.optionalKey(Schema.String),
          queue_limit: Schema.optionalKey(Schema.String),
          payload: Schema.optionalKey(Schema.String),
          job_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          skip_preprocessor: Schema.optionalKey(Schema.Boolean),
          memory_id: Schema.optionalKey(Schema.String),
          take_over: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunWaitResultFvVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          version: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          include_header: Schema.optionalKey(Schema.String),
          queue_limit: Schema.optionalKey(Schema.String),
          job_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          skip_preprocessor: Schema.optionalKey(Schema.Boolean),
          memory_id: Schema.optionalKey(Schema.String),
          take_over: Schema.optionalKey(Schema.Boolean),
          body: ScriptArgsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRunAndStreamFPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          include_header: Schema.optionalKey(Schema.String),
          queue_limit: Schema.optionalKey(Schema.String),
          payload: Schema.optionalKey(Schema.String),
          job_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          skip_preprocessor: Schema.optionalKey(Schema.Boolean),
          memory_id: Schema.optionalKey(Schema.String),
          take_over: Schema.optionalKey(Schema.Boolean),
          poll_delay_ms: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunAndStreamFPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          include_header: Schema.optionalKey(Schema.String),
          queue_limit: Schema.optionalKey(Schema.String),
          job_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          skip_preprocessor: Schema.optionalKey(Schema.Boolean),
          memory_id: Schema.optionalKey(Schema.String),
          take_over: Schema.optionalKey(Schema.Boolean),
          poll_delay_ms: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          body: ScriptArgsSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRunAndStreamFvVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          version: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          include_header: Schema.optionalKey(Schema.String),
          queue_limit: Schema.optionalKey(Schema.String),
          payload: Schema.optionalKey(Schema.String),
          job_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          skip_preprocessor: Schema.optionalKey(Schema.Boolean),
          memory_id: Schema.optionalKey(Schema.String),
          take_over: Schema.optionalKey(Schema.Boolean),
          poll_delay_ms: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunAndStreamFvVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          version: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          include_header: Schema.optionalKey(Schema.String),
          queue_limit: Schema.optionalKey(Schema.String),
          job_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          skip_preprocessor: Schema.optionalKey(Schema.Boolean),
          memory_id: Schema.optionalKey(Schema.String),
          take_over: Schema.optionalKey(Schema.Boolean),
          poll_delay_ms: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          body: ScriptArgsSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRunAndStreamPPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          parent_job: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          tag: Schema.optionalKey(Schema.String),
          cache_ttl: Schema.optionalKey(Schema.String),
          job_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          include_header: Schema.optionalKey(Schema.String),
          queue_limit: Schema.optionalKey(Schema.String),
          payload: Schema.optionalKey(Schema.String),
          skip_preprocessor: Schema.optionalKey(Schema.Boolean),
          poll_delay_ms: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunAndStreamPPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          parent_job: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          tag: Schema.optionalKey(Schema.String),
          cache_ttl: Schema.optionalKey(Schema.String),
          job_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          include_header: Schema.optionalKey(Schema.String),
          queue_limit: Schema.optionalKey(Schema.String),
          skip_preprocessor: Schema.optionalKey(Schema.Boolean),
          poll_delay_ms: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          body: ScriptArgsSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRunAndStreamHHash: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          hash: Schema.String,
          parent_job: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          tag: Schema.optionalKey(Schema.String),
          cache_ttl: Schema.optionalKey(Schema.String),
          job_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          include_header: Schema.optionalKey(Schema.String),
          queue_limit: Schema.optionalKey(Schema.String),
          payload: Schema.optionalKey(Schema.String),
          skip_preprocessor: Schema.optionalKey(Schema.Boolean),
          poll_delay_ms: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunAndStreamHHash: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          hash: Schema.String,
          parent_job: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          tag: Schema.optionalKey(Schema.String),
          cache_ttl: Schema.optionalKey(Schema.String),
          job_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          include_header: Schema.optionalKey(Schema.String),
          queue_limit: Schema.optionalKey(Schema.String),
          skip_preprocessor: Schema.optionalKey(Schema.Boolean),
          poll_delay_ms: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          body: ScriptArgsSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsResultByIdFlowJobIdNodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          flow_job_id: Schema.String,
          node_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsFlowNestedApprovalsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, job_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          approvals: Schema.Array(
            Schema.Struct({
              job_id: Schema.String.check(Schema.isUUID()).annotate({
                description: 'the nested run the step belongs to',
              }),
              subflows: Schema.Array(Schema.String).annotate({
                description:
                  "ids of the subflow steps leading to the nested run, outermost first. Step ids are unique across a flow, loop and branch steps included, so the first one (or the step itself) is a step of the flow run's own graph\n",
              }),
              step_id: Schema.String,
              step_summary: Schema.optionalKey(Schema.String),
              required_events: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'approvals the step required; fewer approvers means it timed out and the flow continued\n',
              }),
              approvers: Schema.Array(
                Schema.Struct({
                  resume_id: Schema.Number.check(Schema.isInt()),
                  approver: Schema.String,
                  approved_at: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  approved: Schema.optionalKey(Schema.Boolean),
                }),
              ),
            }),
          ),
          more: Schema.Boolean.annotate({
            description:
              "more nested runs than are read, typically a loop with an approval in every iteration: their approvals are on those runs' own pages\n",
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsFlowApprovalStepDetailJobIdStepId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          job_id: Schema.String.check(Schema.isUUID()),
          step_id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flow_id: Schema.String.check(Schema.isUUID()),
          step_id: Schema.String,
          status: Schema.Literals([
            'not_reached',
            'skipped',
            'failed',
            'waiting',
            'resumed',
            'not_resumed',
          ]).annotate({
            description:
              "not_reached: the step's own script has not finished yet. failed: the step failed before asking for approval. waiting: the run is suspended on this step. resumed: the run moved past this step. not_resumed: the run ended while waiting (denied, timed out or cancelled).\n",
          }),
          step_job: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'the job of the approval step, once it ran',
            }),
          ),
          step_summary: Schema.optionalKey(Schema.String),
          required_events: Schema.Number.check(Schema.isInt()).annotate({
            description: 'number of approvals required to resume',
          }),
          timeout: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'seconds the run waits for approvals',
            }),
          ),
          suspended_until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'when the wait times out, while waiting' }),
          ),
          form_schema: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'form schema for the approval step' }),
          ),
          hide_cancel: Schema.Boolean,
          continue_on_disapprove_timeout: Schema.Boolean,
          skin: Schema.Literals(['detailed', 'minimal']),
          approval_conditions: Schema.optionalKey(
            Schema.Struct({
              user_auth_required: Schema.Boolean,
              user_groups_required: Schema.Array(Schema.String),
              self_approval_disabled: Schema.Boolean,
            }),
          ),
          can_approve: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'whether the caller can approve, set only while waiting',
            }),
          ),
          description: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: "description returned by the approval step's script",
            }),
          ),
          default_args: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: "default form values returned by the approval step's script",
            }),
          ),
          enums: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: "form enums returned by the approval step's script",
            }),
          ),
          approvals: Schema.Array(
            Schema.Struct({
              resume_id: Schema.Number.check(Schema.isInt()),
              approver: Schema.String,
              approved: Schema.optionalKey(Schema.Boolean),
              value: Schema.optionalKey(Schema.Unknown),
              created_at: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
            }),
          ).annotate({
            description:
              'approvals received. approved and value are known only while the run is live; a finished run keeps approver names and, for approvals recorded since it was kept, created_at.\n',
          }),
          error: Schema.optionalKey(
            Schema.Unknown.annotate({ description: "the run's error, when status is not_resumed" }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsApprovalsWaiting: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          approvals: Schema.Array(
            Schema.Struct({
              job_id: Schema.String.check(Schema.isUUID()).annotate({
                description:
                  'the suspended flow run, the one its approval page takes: the root run, or the branch, loop or subflow run holding the approval step\n',
              }),
              flow_path: Schema.optionalKey(Schema.String),
              flow_summary: Schema.optionalKey(Schema.String),
              step_summary: Schema.optionalKey(Schema.String),
              started_by: Schema.String,
              created_at: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              approvals: Schema.Number.check(Schema.isInt()).annotate({
                description: 'approvals received so far',
              }),
              required_approvals: Schema.Number.check(Schema.isInt()),
            }),
          ).annotate({ description: 'the most recent of the listed runs, at most 100' }),
          total: Schema.Number.check(Schema.isInt()).annotate({
            description: 'how many runs are listed in all',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsJobViewTokenId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsJobPublicViewTokenId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsListPaths: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsListSearch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.Struct({ path: Schema.String, value: Schema.Unknown })),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceRunnablesList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          order_by: Schema.optionalKey(Schema.Literals(['updated', 'name'])),
          order_desc: Schema.optionalKey(Schema.Boolean),
          kinds: Schema.optionalKey(Schema.String),
          show_archived: Schema.optionalKey(Schema.Boolean),
          include_without_main: Schema.optionalKey(Schema.Boolean),
          path_start: Schema.optionalKey(Schema.String),
          paths: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          search_any_order: Schema.optionalKey(Schema.Boolean),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          cursor: Schema.optionalKey(Schema.String),
          include_draft_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.Array(RunnableItemSchema),
          next_cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceRunnablesCounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          kinds: Schema.optionalKey(Schema.String),
          include_without_main: Schema.optionalKey(Schema.Boolean),
          include_draft_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          counts: Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())).annotate({
            description: 'owner prefix (f/<folder> or u/<user>) to count',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          order_desc: Schema.optionalKey(Schema.Boolean),
          created_by: Schema.optionalKey(Schema.String),
          path_start: Schema.optionalKey(Schema.String),
          path_exact: Schema.optionalKey(Schema.String),
          show_archived: Schema.optionalKey(Schema.Boolean),
          starred_only: Schema.optionalKey(Schema.Boolean),
          include_draft_only: Schema.optionalKey(Schema.Boolean),
          with_deployment_msg: Schema.optionalKey(Schema.Boolean),
          without_description: Schema.optionalKey(Schema.Boolean),
          dedicated_worker: Schema.optionalKey(Schema.Boolean),
          label: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          (() => {
            const M0 = FlowSchema
            const M1 = Schema.Struct({
              draft_only: Schema.optionalKey(Schema.Boolean),
              chat_input_enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "`chat_input_enabled` of the flow's value,\nprojected so the list can mark flows that open\nas a chat. Omitted when the value has no such\nfield.\n",
                }),
              ),
              is_draft: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'True when the authed user has a draft for this\nflow — either no deployed row exists at this\npath (draft-only) or the user saved a per-user\ndraft on top of the deployed row.\n',
                }),
              ),
              draft_path: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "User-typed path the editor has staged but not\nyet deployed. Sourced from the draft JSON's\n`draft_path` field (the editor only writes it\nwhen the typed path differs from the deployed\none). Lets the home list render the meaningful\nname instead of the autogenerated\n`u/{user}/draft_{uuid}` URL path. Omitted when\nunchanged.\n",
                }),
              ),
              draft_users: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({ username: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
                ).annotate({
                  description:
                    "Workspace users (including the authed user, and\nthe legacy NULL-email row if any) who have a\nper-user draft at this path. Drives the home\npage's user-avatar circles inside the Draft\nbadge. Omitted when no drafts exist.\n",
                }),
              ),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsHistoryPPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FlowVersionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsGetLatestVersionPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(FlowVersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsListPathsFromWorkspaceRunnableRunnableKindPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          runnable_kind: Schema.Literals(['script', 'flow']),
          path: Schema.String,
          match_path_start: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsListPathsLinkingAgentPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsGetVVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, version: Schema.Number }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFlowsHistoryUpdateVVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          version: Schema.Number,
          deployment_msg: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsGetPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          with_starred_info: Schema.optionalKey(Schema.Boolean),
          get_draft: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = FlowSchema
          const M1 = UserDraftOverlaySchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsDeploymentStatusPPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lock_error_logs: Schema.optionalKey(Schema.String),
          job_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsGetTriggersCountPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(TriggersCountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsListTokensPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TruncatedTokenSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFlowsToggleWorkspaceErrorHandlerPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          muted: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsExistsPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFlowsCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          skip_ci_tests: Schema.optionalKey(Schema.Boolean),
          body: (() => {
            const M0 = OpenFlowWPathSchema
            const M1 = Schema.Struct({
              deployment_message: Schema.optionalKey(Schema.String),
              skip_draft_deletion: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'When true (set by the CLI / git sync), deploying this flow does not delete an existing user draft at the same path.',
                }),
              ),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFlowsUpdatePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          skip_ci_tests: Schema.optionalKey(Schema.Boolean),
          body: (() => {
            const M0 = EditFlowSchema
            const M1 = Schema.Struct({
              deployment_message: Schema.optionalKey(Schema.String),
              skip_draft_deletion: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'When true (set by the CLI / git sync), deploying this flow does not delete an existing user draft at the same path.',
                }),
              ),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFlowsArchivePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          archived: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceFlowsDeletePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          keep_captures: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowConversationsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          flow_path: Schema.optionalKey(Schema.String),
          kind: Schema.optionalKey(Schema.Literals(['test', 'deployed', 'all'])),
          mine: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FlowConversationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSlackAgentsChannels: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(SlackAgentChannelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSlackAgentsAvailableChannels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, cursor: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channels: Schema.Array(Schema.Struct({ id: Schema.String, name: Schema.String })),
          next_cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSlackAgentsStatus: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          signing_secret_set: Schema.Boolean.annotate({
            description:
              "agents answer in Slack only when the server has the Slack app's signing secret (SLACK_SIGNING_SECRET)",
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSlackAgentsAgentChannelsPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slack_team_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'the connected Slack workspace; absent when Slack is not connected',
            }),
          ),
          signing_secret_set: Schema.Boolean.annotate({
            description:
              "agents answer in Slack only when the server has the Slack app's signing secret (SLACK_SIGNING_SECRET)",
          }),
          bot_name: Schema.optionalKey(
            Schema.String.annotate({
              description: "the bot's Slack handle; absent when Slack can't be reached",
            }),
          ),
          missing_scopes: Schema.Array(Schema.String).annotate({
            description:
              "agent scopes the workspace's Slack connection lacks, so it must be reconnected with AI agents enabled",
          }),
          runs_as: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'who the agent runs as (its on_behalf_of); absent unless it runs on behalf of someone',
            }),
          ),
          anyone: Schema.Boolean.annotate({
            description:
              'whether anyone in its channels can ask it (its slack_anyone, kept only while it runs on behalf of someone), rather than workspace members only',
          }),
          can_share: Schema.Boolean.annotate({
            description:
              "whether the caller can change the agent's channels, as anyone who can edit it can",
          }),
          channels: Schema.Array(SlackAgentChannelSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSlackAgentsAgentChannelsPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          channel_id: Schema.String,
          channel_name: Schema.String,
          is_default: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'whether the agent answers bot mentions in the channel that name no agent',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceSlackAgentsAgentChannelsPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, path: Schema.String, channel_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFlowConversationsUpdateConversationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          conversation_id: Schema.String.check(Schema.isUUID()),
          title: Schema.String.annotate({ description: "the chat's name" }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceFlowConversationsDeleteConversationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          conversation_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowConversationsConversationIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          conversation_id: Schema.String.check(Schema.isUUID()),
          after_seq: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FlowConversationMessageSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiComplete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          system: Schema.String,
          user: Schema.String,
          model: Schema.optionalKey(
            AIProviderModelSchema.annotate({
              description:
                "defaults to the AI config's default model. Must be enabled in the AI settings, or be the default, metadata or code-completion model.\n",
            }),
          ),
          max_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ text: Schema.String, model: AIProviderModelSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiWebSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          query: Schema.String,
          max_results: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(10),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.Array(
            Schema.Struct({
              title: Schema.String,
              url: Schema.String,
              published_date: Schema.optionalKey(Schema.String),
              content: Schema.String,
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiWebFetch: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, url: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String,
          title: Schema.optionalKey(Schema.String),
          content: Schema.String,
          truncated: Schema.Boolean,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsDatasetsList: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(EvalDatasetSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiEvalsDatasetsCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ),
          summary: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ),
          ),
          scorers: Schema.optionalKey(Schema.Array(ScorerSchema).check(Schema.isMaxLength(20))),
          cases: Schema.optionalKey(
            Schema.Array(NewEvalCaseSchema)
              .check(Schema.isMaxLength(1000))
              .annotate({
                description:
                  'The cases to create the dataset holding, so one can be assembled in a single act rather than created empty and filled in afterwards.',
              }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsDatasetsGetPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(EvalDatasetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiEvalsDatasetsUpdatePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          summary: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description: 'Left out to keep the stored summary; sent as "" to clear it.',
            }),
          ),
          scorers: Schema.optionalKey(
            Schema.Array(ScorerSchema)
              .check(Schema.isMaxLength(20))
              .annotate({
                description:
                  "Left out to keep the dataset's columns as they are; sent to replace them wholesale.\n",
              }),
          ),
          cases: Schema.optionalKey(
            Schema.Array(SaveEvalCaseSchema)
              .check(Schema.isMaxLength(1000))
              .annotate({
                description:
                  'The cases as they should stand afterwards: all of them, each carrying its id if the dataset already has it. Sent with the rest of an edit so that a rename the dataset refuses refuses the case edits with it.\n',
              }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiEvalsDatasetsDeletePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsCasesListPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ cases: Schema.Array(EvalCaseSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsSubjectState: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsRunPayload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, job_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          run: Schema.Struct({}).annotate({
            description: 'The case, the answer, and every tool call the agent made.',
          }),
          rendered: Schema.String.annotate({
            description: 'The same run as a judge agent is shown it.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsScorerDefaults: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          judge_prompt: Schema.String.annotate({
            description: 'The system prompt a judge agent is created with.',
          }),
          script_template: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsScorersRecent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          kind: Schema.optionalKey(Schema.Literals(['script', 'agent'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          (() => {
            const M0 = ScorerSchema
            const M1 = Schema.Struct({
              dataset: Schema.String.annotate({ description: 'The dataset it is a column of.' }),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiEvalsExperimentsRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          dataset: Schema.String,
          subject: EvalSubjectSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiEvalsExperimentsCollect: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsExperimentsListAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          subject_path: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EvalExperimentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsExperimentsResultsPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          baseline: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          experiment: EvalExperimentSchema,
          baseline: Schema.optionalKey(EvalExperimentSchema),
          scorers: Schema.Array(ScorerSchema).annotate({
            description: 'The columns, which belong to the dataset rather than the experiment.',
          }),
          rows: Schema.Array(ExperimentRowSchema),
          means: Schema.Array(ScorerMeanSchema),
          regressed: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Cells scoring lower than the baseline, across every column.',
          }),
          subject_current_version: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'The version the subject is on now. A row that ran against an earlier one describes an agent that no longer exists.\n',
              }),
          ),
          subject_deployed_hash: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'What the agent hashes to as deployed. A run of unsaved edits carrying this hash ran exactly what is deployed now — the edits were saved — so it is a run of that version rather than of edits.\n',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePathAutocompleteListPaths: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, force: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ paths: Schema.Array(Schema.String) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceRawAppsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          order_desc: Schema.optionalKey(Schema.Boolean),
          created_by: Schema.optionalKey(Schema.String),
          path_start: Schema.optionalKey(Schema.String),
          path_exact: Schema.optionalKey(Schema.String),
          starred_only: Schema.optionalKey(Schema.Boolean),
          label: Schema.optionalKey(Schema.String),
          include_draft_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ListableRawAppSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSharedUiGet: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          files: Schema.Record(Schema.String, Schema.String),
          version: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          edited_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          edited_by: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSharedUiList: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paths: Schema.Array(Schema.String),
          sizes: Schema.Record(
            Schema.String,
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          version: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          edited_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          edited_by: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSharedUiVersion: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWWorkspaceSharedUi: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          files: Schema.Record(Schema.String, Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiUsage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          days: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(365),
            ),
          ),
          group_by: Schema.optionalKey(Schema.Literals(['day', 'user', 'model'])),
          scope: Schema.optionalKey(Schema.Literals(['workspace', 'self'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          buckets: Schema.Array(AITokenUsageBucketSchema),
          truncated: Schema.Boolean.annotate({
            description: 'more buckets matched than were returned, so summing them under-reports',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiUsage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, events: Schema.Array(AITokenUsageEventSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiSessionToolsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          name: Schema.String,
          args: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: "the tool's arguments, as the model sent them",
            }),
          ),
          context: Schema.optionalKey(
            Schema.Struct({
              live_editors: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    kind: Schema.String,
                    storage_path: Schema.String,
                    effective_path: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              cells: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    kind: Schema.String,
                    storage_path: Schema.String,
                    value: Schema.Unknown,
                  }),
                ),
              ),
            }).annotate({ description: 'browser-held state the tool reads' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          text: Schema.String,
          is_error: Schema.Boolean,
          effects: Schema.Array(Schema.Unknown),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiSessionToolsSecretRequestOpen: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, token: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiSessionsList: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.Boolean,
          storage_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'names the storage answered from; sync state recorded against another one is void',
            }),
          ),
          backup_generation: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'bumped by every workspace key rotation; sync state recorded under another one is void',
            }),
          ),
          fallback: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "the storage answered from is the instance object store, standing in for a workspace without storage of its own; a removal owed to it is retired by any answer from the workspace's own storage",
            }),
          ),
          sessions: Schema.Array(AISessionBackupListingSchema).annotate({
            description: 'the newest 500 at most',
          }),
          truncated: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'the user has more sessions than the answer names',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiSessionsPull: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          ids: Schema.Array(Schema.String).check(Schema.isMaxLength(20)),
          resume: Schema.optionalKey(AISessionBackupCursorSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.Boolean,
          storage_id: Schema.optionalKey(Schema.String),
          backup_generation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          fallback: Schema.optionalKey(Schema.Boolean),
          sessions: Schema.Array(AISessionBackupSchema),
          deferred: Schema.Array(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiSessionsPush: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          owner: Schema.String.annotate({
            description:
              "the email the push was prepared for; refused with a 409 when it is not the caller's",
          }),
          sessions: Schema.optionalKey(Schema.Array(AISessionBackupPushSchema)),
          removed: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.Boolean,
          storage_id: Schema.optionalKey(Schema.String),
          backup_generation: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          fallback: Schema.optionalKey(Schema.Boolean),
          results: Schema.Array(
            Schema.Struct({
              id: Schema.String,
              error: Schema.optionalKey(Schema.String),
              needs_whole: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'nothing was written and the session must be pushed whole again; an incremental part found no listed session to ride on (the backup was removed, or a push split over parts is in progress or was abandoned), or a later part of a push split over parts found another push had superseded it',
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiSharedArtifactsShare: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          artifact_id: Schema.String.annotate({
            description: "the artifact's id in the author's session",
          }),
          name: Schema.String,
          kind: Schema.Literals(['md', 'html']),
          version: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          content: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SharedAiArtifactInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiSharedArtifactsStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, artifact_id: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          retention_secs: Schema.Number.check(Schema.isInt()),
          share: Schema.optionalKey(SharedAiArtifactInfoSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiSharedArtifactsList: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(SharedAiArtifactInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiSharedArtifactsGetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = SharedAiArtifactInfoSchema
          const M1 = Schema.Struct({
            content: Schema.String,
            can_unshare: Schema.Boolean.annotate({
              description: 'whether the caller authored the share or is a workspace admin',
            }),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceAiSharedArtifactsDeleteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiSharedSessionsShare: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          session_id: Schema.String.annotate({
            description: "the session's id in the author's browser",
          }),
          name: Schema.String,
          is_public: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'left as it is on an existing share when absent; a new share starts private',
            }),
          ),
          message_count: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          snapshot: Schema.Unknown,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SharedAiSessionInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiSharedSessionsStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, session_id: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ share: Schema.optionalKey(SharedAiSessionInfoSchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiSharedSessionsList: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          (() => {
            const M0 = SharedAiSessionInfoSchema
            const M1 = Schema.Struct({
              mine: Schema.Boolean,
              session_id: Schema.optionalKey(Schema.String),
              opened_at: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({ description: 'when the caller last opened this share by link' }),
              ),
            })
            const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })(),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiSharedSessionsSetPublicId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          is_public: Schema.Boolean,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SharedAiSessionInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiUSharedSessionsGetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = SharedAiSessionInfoSchema
          const M1 = Schema.Struct({
            snapshot: Schema.Unknown,
            can_unshare: Schema.Boolean.annotate({
              description: 'whether the caller authored the share or is a workspace admin',
            }),
            mine: Schema.Boolean.annotate({ description: 'whether the caller authored the share' }),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceAiSharedSessionsOpenedId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceAiSharedSessionsDeleteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsGetDataVSecretWithExtension: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, secretWithExtension: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsListSearch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.Struct({ path: Schema.String, value: Schema.Unknown })),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          order_desc: Schema.optionalKey(Schema.Boolean),
          created_by: Schema.optionalKey(Schema.String),
          path_start: Schema.optionalKey(Schema.String),
          path_exact: Schema.optionalKey(Schema.String),
          starred_only: Schema.optionalKey(Schema.Boolean),
          include_draft_only: Schema.optionalKey(Schema.Boolean),
          with_deployment_msg: Schema.optionalKey(Schema.Boolean),
          label: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ListableAppSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          value: Schema.Unknown,
          summary: Schema.String,
          policy: PolicySchema,
          deployment_message: Schema.optionalKey(Schema.String),
          custom_path: Schema.optionalKey(Schema.String),
          preserve_on_behalf_of: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
            }),
          ),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
          skip_draft_deletion: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsCreateRaw: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsExistsPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsGetPPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          with_starred_info: Schema.optionalKey(Schema.Boolean),
          get_draft: Schema.optionalKey(Schema.Boolean),
          raw_app: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = AppWithLastVersionSchema
          const M1 = UserDraftOverlaySchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsPreviewSdkToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String.annotate({
            description: 'App being edited; may not be deployed yet.',
          }),
          scopes: Schema.Array(Schema.String).annotate({
            description:
              "Scopes from the policy being edited. Capped by the curated allowlist and by the caller's own scopes, and minted as the caller, so it grants nothing they could not mint themselves.\n",
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsEmbedTokenPPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          sdk_consent: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmbedTokenResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsGetLitePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(AppWithLastVersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsHistoryPPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AppHistorySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsGetLatestVersionPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(AppHistorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsListPathsFromWorkspaceRunnableRunnableKindPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          runnable_kind: Schema.Literals(['script', 'flow']),
          path: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsHistoryUpdateAIdVVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.Number.check(Schema.isInt()),
          version: Schema.Number.check(Schema.isInt()),
          deployment_msg: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsUGuestEntryPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(GuestEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsUPublicAppPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(AppWithLastVersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsUEmbedTokenSecret: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          secret: Schema.String,
          sdk_consent: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmbedTokenResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsUPublicResourcePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsSecretOfPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsSecretOfLatestVersionPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsGetVId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppWithLastVersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceAppsDeletePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsUpdatePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          summary: Schema.optionalKey(Schema.String),
          value: Schema.optionalKey(Schema.Unknown),
          policy: Schema.optionalKey(PolicySchema),
          execution_mode: Schema.optionalKey(
            Schema.Literals(['viewer', 'publisher', 'guest', 'anonymous']).annotate({
              description:
                "Changes who may open the app and leaves the rest of the deployed policy, its run-as user included, as it is. Applied under the same lock as a deploy, so neither overwrites the other. Cannot be sent with `policy`, which states its own mode. When the app runs as another user, refused to a caller who is neither an admin nor in 'wm_deployers', and to an operator with builder rights even in 'wm_deployers'; they change the mode by deploying.",
            }),
          ),
          deployment_message: Schema.optionalKey(Schema.String),
          custom_path: Schema.optionalKey(Schema.String),
          preserve_on_behalf_of: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
            }),
          ),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
          skip_draft_deletion: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
            }),
          ),
          allow_kind_change: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When true, this deploy may switch the app between low-code and raw. Without it, deploying a value to an app of the other kind is refused so an app is never converted by accident.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppDeployedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsCreateRawSource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          summary: Schema.String,
          value: Schema.Struct({
            files: Schema.Record(Schema.String, Schema.String),
            runnables: Schema.optionalKey(Schema.Struct({})),
            data: Schema.optionalKey(Schema.Struct({})),
          }).annotate({
            description:
              "The raw app's value. `files` maps each source path to its content and must contain an entry point; `runnables` and `data` are carried through unchanged.",
          }),
          policy: PolicySchema,
          deployment_message: Schema.optionalKey(Schema.String),
          custom_path: Schema.optionalKey(Schema.String),
          preserve_on_behalf_of: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
            }),
          ),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
          skip_draft_deletion: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsUpdateRawSourcePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          summary: Schema.optionalKey(Schema.String),
          value: Schema.Struct({
            files: Schema.Record(Schema.String, Schema.String),
            runnables: Schema.optionalKey(Schema.Struct({})),
            data: Schema.optionalKey(Schema.Struct({})),
          }).annotate({
            description:
              "The raw app's value. `files` maps each source path (e.g. `/index.tsx`, `/App.tsx`, `/package.json`) to its content and must contain an entry point (`/index.tsx`, `/index.ts` or `/index.js`); `runnables` and `data` are carried through unchanged.",
          }),
          policy: Schema.optionalKey(PolicySchema),
          deployment_message: Schema.optionalKey(Schema.String),
          custom_path: Schema.optionalKey(Schema.String),
          preserve_on_behalf_of: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When true and the caller is a member of the 'wm_deployers' group, preserves the original on_behalf_of value in the policy instead of overwriting it.",
            }),
          ),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
          skip_draft_deletion: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When true (set by the CLI / git sync), deploying this app does not delete an existing user draft at the same path.',
            }),
          ),
          allow_kind_change: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'When true, this deploy may switch the app between low-code and raw. Without it, deploying a value to an app of the other kind is refused so an app is never converted by accident.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppDeployedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsUpdateRawPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(AppDeployedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsCustomPathExistsCustomPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, custom_path: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsSignS3Objects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          s3_objects: Schema.Array(S3ObjectSchema),
          expiry_secs: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'how long the signature stays valid, in seconds. Defaults to 43200 (12h) and is clamped server-side to [60, 604800] (1 minute to 7 days).',
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(S3ObjectSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsUExecuteComponentPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          component: Schema.String,
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          args: Schema.Unknown,
          raw_code: Schema.optionalKey(
            Schema.Struct({
              content: Schema.String,
              language: Schema.String,
              path: Schema.optionalKey(Schema.String),
              lock: Schema.optionalKey(Schema.String),
              cache_ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              tag: Schema.optionalKey(Schema.String),
              modules: Schema.optionalKey(
                Schema.NullOr(Schema.Record(Schema.String, ScriptModuleSchema)).annotate({
                  description:
                    'Additional modules keyed by relative file path. Honored in preview only: a deployed app runs the modules stored with its runnable.',
                }),
              ),
            }),
          ),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          force_viewer_static_fields: Schema.optionalKey(Schema.Struct({})),
          force_viewer_one_of_fields: Schema.optionalKey(Schema.Struct({})),
          force_viewer_allow_user_resources: Schema.optionalKey(Schema.Array(Schema.String)),
          force_viewer_sensitive_inputs: Schema.optionalKey(Schema.Array(Schema.String)),
          force_viewer_delete_after_secs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          run_query_params: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'Runnable query parameters' }),
          ),
          temp_script_refs: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
              description:
                'Map of relative-import script path -> temp storage hash. Only honored for inline-script (raw_code) execution so app dev resolves those imports from not-yet-deployed local content.',
            }),
          ),
          on_behalf_of: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Preview mode (force_viewer_static_fields set) only: run as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
            }),
          ),
          viewer_data_access: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                "Preview mode only: the inline runnable's viewer_data_access policy setting (run mode reads it from the deployed policy).",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsUUploadS3FilePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          file_key: Schema.optionalKey(Schema.String),
          file_extension: Schema.optionalKey(Schema.String),
          s3_resource_path: Schema.optionalKey(Schema.String),
          resource_type: Schema.optionalKey(Schema.String),
          storage: Schema.optionalKey(Schema.String),
          content_type: Schema.optionalKey(Schema.String),
          content_disposition: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ file_key: Schema.String, delete_token: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceAppsUDeleteS3File: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, delete_token: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsULoadFileMetadataPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          file_key: Schema.String,
          storage: Schema.optionalKey(Schema.String),
          sig: Schema.optionalKey(Schema.String),
          exp: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WindmillFileMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsULoadFilePreviewPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          file_key: Schema.String,
          file_size_in_bytes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          file_mime_type: Schema.optionalKey(Schema.String),
          csv_separator: Schema.optionalKey(Schema.String),
          csv_has_header: Schema.optionalKey(Schema.Boolean),
          read_bytes_from: Schema.Number.check(Schema.isInt()),
          read_bytes_length: Schema.Number.check(Schema.isInt()),
          storage: Schema.optionalKey(Schema.String),
          sig: Schema.optionalKey(Schema.String),
          exp: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WindmillFilePreviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsULoadParquetPreviewPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          file_key: Schema.String,
          offset: Schema.optionalKey(Schema.Number),
          limit: Schema.optionalKey(Schema.Number),
          sort_col: Schema.optionalKey(Schema.String),
          sort_desc: Schema.optionalKey(Schema.Boolean),
          search_col: Schema.optionalKey(Schema.String),
          search_term: Schema.optionalKey(Schema.String),
          storage: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.String),
          sig: Schema.optionalKey(Schema.String),
          exp: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsULoadCsvPreviewPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          file_key: Schema.String,
          offset: Schema.optionalKey(Schema.Number),
          limit: Schema.optionalKey(Schema.Number),
          sort_col: Schema.optionalKey(Schema.String),
          sort_desc: Schema.optionalKey(Schema.Boolean),
          search_col: Schema.optionalKey(Schema.String),
          search_term: Schema.optionalKey(Schema.String),
          storage: Schema.optionalKey(Schema.String),
          csv_separator: Schema.optionalKey(Schema.String),
          csv_has_header: Schema.optionalKey(Schema.Boolean),
          filters: Schema.optionalKey(Schema.String),
          sig: Schema.optionalKey(Schema.String),
          exp: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsULoadTableCountPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          file_key: Schema.String,
          search_col: Schema.optionalKey(Schema.String),
          search_term: Schema.optionalKey(Schema.String),
          storage: Schema.optionalKey(Schema.String),
          csv_separator: Schema.optionalKey(Schema.String),
          csv_has_header: Schema.optionalKey(Schema.Boolean),
          filters: Schema.optionalKey(Schema.String),
          sig: Schema.optionalKey(Schema.String),
          exp: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ count: Schema.optionalKey(Schema.Number) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsUDownloadS3ParquetFileAsCsvPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          file_key: Schema.String,
          storage: Schema.optionalKey(Schema.String),
          sig: Schema.optionalKey(Schema.String),
          exp: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunFPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          scheduled_for: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          scheduled_in_secs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          skip_preprocessor: Schema.optionalKey(Schema.Boolean),
          parent_job: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          tag: Schema.optionalKey(Schema.String),
          job_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          include_header: Schema.optionalKey(Schema.String),
          invisible_to_owner: Schema.optionalKey(Schema.Boolean),
          memory_id: Schema.optionalKey(Schema.String),
          take_over: Schema.optionalKey(Schema.Boolean),
          body: ScriptArgsSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunFvVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          version: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          scheduled_for: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          scheduled_in_secs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          skip_preprocessor: Schema.optionalKey(Schema.Boolean),
          parent_job: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          tag: Schema.optionalKey(Schema.String),
          job_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          include_header: Schema.optionalKey(Schema.String),
          invisible_to_owner: Schema.optionalKey(Schema.Boolean),
          memory_id: Schema.optionalKey(Schema.String),
          take_over: Schema.optionalKey(Schema.Boolean),
          body: ScriptArgsSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunBatchRerunJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          job_ids: Schema.Array(Schema.String),
          script_options_by_path: Schema.Record(
            Schema.String,
            Schema.Struct({
              input_transforms: Schema.optionalKey(
                Schema.Record(Schema.String, InputTransformSchema),
              ),
              use_latest_version: Schema.optionalKey(Schema.Boolean),
            }),
          ),
          flow_options_by_path: Schema.Record(
            Schema.String,
            Schema.Struct({
              input_transforms: Schema.optionalKey(
                Schema.Record(Schema.String, InputTransformSchema),
              ),
              use_latest_version: Schema.optionalKey(Schema.Boolean),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRestartFId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          scheduled_for: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          scheduled_in_secs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          parent_job: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          tag: Schema.optionalKey(Schema.String),
          job_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          include_header: Schema.optionalKey(Schema.String),
          invisible_to_owner: Schema.optionalKey(Schema.Boolean),
          step_id: Schema.String.annotate({
            description:
              'top-level step id to restart the flow from (or the outermost container when restarting at a nested step)',
          }),
          branch_or_iteration_n: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'for branchall or loop at the top level, the iteration at which the flow should restart (optional)',
            }),
          ),
          flow_version: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'specific flow version to use for restart (optional, uses current version if not specified)',
            }),
          ),
          failed_only: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'for a parallel for-loop or branch-all at the restart point (`step_id`, or the last `nested_path` entry), keep the iterations (branches) that succeeded and rerun only the others from their first step, each in its original position. Cannot be combined with an iteration to restart at on that same step.',
            }),
          ),
          from_failed_step: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'with `failed_only`, resume each failed iteration (branch) at the step where it failed, keeping the steps before it, rather than rerunning it from its first step.',
            }),
          ),
          nested_path: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                step_id: Schema.String.annotate({ description: 'step id at this nesting level' }),
                branch_or_iteration_n: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'for ForLoop containers, the iteration to restart at (0-based; iterations 0..n-1 are preserved)',
                  }),
                ),
              }),
            ).annotate({
              description:
                "path of additional steps to descend into AFTER `step_id`. Each entry represents one level of nesting inside the spawned child of the previous level's container (BranchOne / sequential ForLoop iteration / Subflow). When non-empty, the actual restart point is the LAST entry's step_id.",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunHHash: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          hash: Schema.String,
          scheduled_for: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          scheduled_in_secs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          skip_preprocessor: Schema.optionalKey(Schema.Boolean),
          parent_job: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          tag: Schema.optionalKey(Schema.String),
          cache_ttl: Schema.optionalKey(Schema.String),
          job_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          retry: Schema.optionalKey(Schema.String),
          include_header: Schema.optionalKey(Schema.String),
          invisible_to_owner: Schema.optionalKey(Schema.Boolean),
          body: Schema.Struct({}),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          include_header: Schema.optionalKey(Schema.String),
          invisible_to_owner: Schema.optionalKey(Schema.Boolean),
          timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          job_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          content: Schema.optionalKey(Schema.String.annotate({ description: 'The code to run' })),
          path: Schema.optionalKey(
            Schema.String.annotate({ description: 'The path to the script' }),
          ),
          script_hash: Schema.optionalKey(
            Schema.String.annotate({ description: 'The hash of the script' }),
          ),
          args: ScriptArgsSchema,
          language: Schema.optionalKey(ScriptLangSchema),
          tag: Schema.optionalKey(Schema.String),
          kind: Schema.optionalKey(Schema.Literals(['code', 'identity', 'http'])),
          dedicated_worker: Schema.optionalKey(Schema.Boolean),
          lock: Schema.optionalKey(Schema.String),
          flow_path: Schema.optionalKey(Schema.String),
          modules: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, ScriptModuleSchema)).annotate({
              description: 'Additional script modules keyed by relative file path',
            }),
          ),
          temp_script_refs: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
              description:
                'Map of relative-import script path -> temp storage hash so the preview job resolves those imports from not-yet-deployed local content instead of the deployed script',
            }),
          ),
          on_behalf_of: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Run the preview as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
            }),
          ),
          viewer_data_access: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                "Data table and object storage access as the caller rather than as the job's identity, as a full-code app's inline runnable flagged viewer_data_access does for its viewer.",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunInlinePreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          content: Schema.String.annotate({ description: 'The code to run' }),
          args: ScriptArgsSchema,
          language: ScriptLangSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunInlinePPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          args: Schema.optionalKey(ScriptArgsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunInlineHHash: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          hash: Schema.String,
          args: Schema.optionalKey(ScriptArgsSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunWaitResultPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          content: Schema.optionalKey(Schema.String.annotate({ description: 'The code to run' })),
          path: Schema.optionalKey(
            Schema.String.annotate({ description: 'The path to the script' }),
          ),
          script_hash: Schema.optionalKey(
            Schema.String.annotate({ description: 'The hash of the script' }),
          ),
          args: ScriptArgsSchema,
          language: Schema.optionalKey(ScriptLangSchema),
          tag: Schema.optionalKey(Schema.String),
          kind: Schema.optionalKey(Schema.Literals(['code', 'identity', 'http'])),
          dedicated_worker: Schema.optionalKey(Schema.Boolean),
          lock: Schema.optionalKey(Schema.String),
          flow_path: Schema.optionalKey(Schema.String),
          modules: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, ScriptModuleSchema)).annotate({
              description: 'Additional script modules keyed by relative file path',
            }),
          ),
          temp_script_refs: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
              description:
                'Map of relative-import script path -> temp storage hash so the preview job resolves those imports from not-yet-deployed local content instead of the deployed script',
            }),
          ),
          on_behalf_of: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Run the preview as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
            }),
          ),
          viewer_data_access: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                "Data table and object storage access as the caller rather than as the job's identity, as a full-code app's inline runnable flagged viewer_data_access does for its viewer.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsWorkflowAsCodeJobIdEntrypoint: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          job_id: Schema.String,
          entrypoint: Schema.String,
          args: ScriptArgsSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunDependencies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          raw_scripts: Schema.Array(RawScriptForDependenciesSchema),
          entrypoint: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ lock: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunDependenciesAsync: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          raw_scripts: Schema.Array(RawScriptForDependenciesSchema),
          entrypoint: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunFlowDependenciesAsync: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          flow_value: FlowValueSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunFlowTestPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          job_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          args: Schema.optionalKey(ScriptArgsSchema),
          steps: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Struct({
                return_value: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description: 'the step is skipped and returns this value',
                  }),
                ),
                function: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'name of a function of the code of `caller_job_id` that runs instead of the step (exported, in TypeScript)',
                  }),
                ),
              }),
            ).annotate({
              description:
                'step id -> override. A step inside a subflow is named by the path of step ids to it, `sub:inner` for step `inner` of the subflow that step `sub` calls.',
            }),
          ),
          caller_job_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'the job whose code defines the replacing functions, usually the calling test; a script run or a script preview. Required with a `function` override.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunPreviewFlow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            workspace: Schema.String,
            include_header: Schema.optionalKey(Schema.String),
            invisible_to_owner: Schema.optionalKey(Schema.Boolean),
            job_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
            memory_id: Schema.optionalKey(Schema.String),
            take_over: Schema.optionalKey(Schema.Boolean),
            value: FlowValueSchema,
            path: Schema.optionalKey(Schema.String),
            args: ScriptArgsSchema,
            tag: Schema.optionalKey(Schema.String),
            restarted_from: Schema.optionalKey(RestartedFromSchema),
            temp_script_refs: Schema.optionalKey(
              Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
                description:
                  'Map of relative-import script path -> temp storage hash, propagated to each flow step so inline-script relative imports resolve from not-yet-deployed local content instead of the deployed script',
              }),
            ),
            on_behalf_of: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'Run the preview as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['content'].every((key) => key in input))),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunAgentPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          memory_id: Schema.optionalKey(Schema.String),
          take_over: Schema.optionalKey(Schema.Boolean),
          user_message: Schema.optionalKey(Schema.String),
          user_attachments: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          previous_messages: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                "The history to answer from, as chat messages, when the agent's memory is off.\nAn agent with managed memory reads its conversation instead and ignores this.\n",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunWaitResultPreviewFlow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            workspace: Schema.String,
            memory_id: Schema.optionalKey(Schema.String),
            take_over: Schema.optionalKey(Schema.Boolean),
            value: FlowValueSchema,
            path: Schema.optionalKey(Schema.String),
            args: ScriptArgsSchema,
            tag: Schema.optionalKey(Schema.String),
            restarted_from: Schema.optionalKey(RestartedFromSchema),
            temp_script_refs: Schema.optionalKey(
              Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
                description:
                  'Map of relative-import script path -> temp storage hash, propagated to each flow step so inline-script relative imports resolve from not-yet-deployed local content instead of the deployed script',
              }),
            ),
            on_behalf_of: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'Run the preview as this identity (an email, `u/<username>` or `g/<group>`) instead of the caller. Naming anyone other than yourself requires being an admin or a member of wm_deployers.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['content'].every((key) => key in input))),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunDynamicSelect: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          entrypoint_function: Schema.String.annotate({
            description: 'Name of the function to execute for dynamic select',
          }),
          args: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'Arguments to pass to the function' }),
          ),
          runnable_ref: Schema.Union([
            Schema.Struct({
              source: Schema.Literal('deployed'),
              path: Schema.String.annotate({ description: 'Path to the deployed script or flow' }),
              runnable_kind: RunnableKindSchema,
            }),
            Schema.Struct({
              source: Schema.Literal('inline'),
              code: Schema.String.annotate({ description: 'Code content for inline execution' }),
              language: Schema.optionalKey(ScriptLangSchema),
            }),
          ]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsQueueList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          order_desc: Schema.optionalKey(Schema.Boolean),
          created_by: Schema.optionalKey(Schema.String),
          parent_job: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          worker: Schema.optionalKey(Schema.String),
          script_path_exact: Schema.optionalKey(Schema.String),
          script_path_start: Schema.optionalKey(Schema.String),
          schedule_path: Schema.optionalKey(Schema.String),
          trigger_path: Schema.optionalKey(Schema.String),
          trigger_kind: Schema.optionalKey(Schema.String),
          script_hash: Schema.optionalKey(Schema.String),
          started_before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          started_after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          success: Schema.optionalKey(Schema.Boolean),
          scheduled_for_before_now: Schema.optionalKey(Schema.Boolean),
          job_kinds: Schema.optionalKey(Schema.String),
          suspended: Schema.optionalKey(Schema.Boolean),
          running: Schema.optionalKey(Schema.Boolean),
          args: Schema.optionalKey(Schema.String),
          result: Schema.optionalKey(Schema.String),
          allow_wildcards: Schema.optionalKey(Schema.Boolean),
          tag: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          all_workspaces: Schema.optionalKey(Schema.Boolean),
          is_not_schedule: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(QueuedJobSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsQueueCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          all_workspaces: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          database_length: Schema.Number.check(Schema.isInt()),
          suspended: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsOldest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          all_workspaces: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsCompletedCount: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ database_length: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsCompletedCountJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          completed_after_s_ago: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          success: Schema.optionalKey(Schema.Boolean),
          tags: Schema.optionalKey(Schema.String),
          all_workspaces: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsListFilteredUuids: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          order_desc: Schema.optionalKey(Schema.Boolean),
          created_by: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          worker: Schema.optionalKey(Schema.String),
          parent_job: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          script_path_exact: Schema.optionalKey(Schema.String),
          script_path_start: Schema.optionalKey(Schema.String),
          schedule_path: Schema.optionalKey(Schema.String),
          script_hash: Schema.optionalKey(Schema.String),
          started_before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          started_after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          completed_before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          completed_after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_before_queue: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_after_queue: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          running: Schema.optionalKey(Schema.Boolean),
          scheduled_for_before_now: Schema.optionalKey(Schema.Boolean),
          job_kinds: Schema.optionalKey(Schema.String),
          suspended: Schema.optionalKey(Schema.Boolean),
          args: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          result: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          is_skipped: Schema.optionalKey(Schema.Boolean),
          resolved: Schema.optionalKey(Schema.Boolean),
          is_flow_step: Schema.optionalKey(Schema.Boolean),
          has_null_parent: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          status: Schema.optionalKey(
            Schema.Literals(['success', 'failure', 'canceled', 'skipped']),
          ),
          all_workspaces: Schema.optionalKey(Schema.Boolean),
          is_not_schedule: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsQueueListFilteredUuids: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          order_desc: Schema.optionalKey(Schema.Boolean),
          created_by: Schema.optionalKey(Schema.String),
          parent_job: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          script_path_exact: Schema.optionalKey(Schema.String),
          script_path_start: Schema.optionalKey(Schema.String),
          schedule_path: Schema.optionalKey(Schema.String),
          script_hash: Schema.optionalKey(Schema.String),
          started_before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          started_after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          success: Schema.optionalKey(Schema.Boolean),
          scheduled_for_before_now: Schema.optionalKey(Schema.Boolean),
          job_kinds: Schema.optionalKey(Schema.String),
          suspended: Schema.optionalKey(Schema.Boolean),
          running: Schema.optionalKey(Schema.Boolean),
          args: Schema.optionalKey(Schema.String),
          result: Schema.optionalKey(Schema.String),
          allow_wildcards: Schema.optionalKey(Schema.Boolean),
          tag: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          concurrency_key: Schema.optionalKey(Schema.String),
          has_null_parent: Schema.optionalKey(Schema.Boolean),
          all_workspaces: Schema.optionalKey(Schema.Boolean),
          is_not_schedule: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsQueueRunNowId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsQueueCancelSelection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          force_cancel: Schema.optionalKey(Schema.Boolean),
          all_workspaces: Schema.optionalKey(Schema.Boolean),
          body: Schema.Array(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsGetOtelTracesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceTriggerTriggerKindResumeSuspendedTriggerJobsTriggerPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          trigger_kind: JobTriggerKindSchema,
          trigger_path: Schema.String,
          job_ids: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Optional list of specific job UUIDs to reassign. If not provided, all suspended jobs for the trigger will be reassigned.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceTriggerTriggerKindCancelSuspendedTriggerJobsTriggerPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          trigger_kind: JobTriggerKindSchema,
          trigger_path: Schema.String,
          job_ids: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
              description:
                'Optional list of specific job UUIDs to cancel. If not provided, all suspended jobs for the trigger will be canceled.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsCompletedList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          order_desc: Schema.optionalKey(Schema.Boolean),
          created_by: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          worker: Schema.optionalKey(Schema.String),
          parent_job: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          script_path_exact: Schema.optionalKey(Schema.String),
          script_path_start: Schema.optionalKey(Schema.String),
          schedule_path: Schema.optionalKey(Schema.String),
          script_hash: Schema.optionalKey(Schema.String),
          started_before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          started_after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          success: Schema.optionalKey(Schema.Boolean),
          status: Schema.optionalKey(
            Schema.Literals(['success', 'failure', 'canceled', 'skipped']),
          ),
          job_kinds: Schema.optionalKey(Schema.String),
          args: Schema.optionalKey(Schema.String),
          result: Schema.optionalKey(Schema.String),
          allow_wildcards: Schema.optionalKey(Schema.Boolean),
          tag: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          is_skipped: Schema.optionalKey(Schema.Boolean),
          resolved: Schema.optionalKey(Schema.Boolean),
          is_flow_step: Schema.optionalKey(Schema.Boolean),
          has_null_parent: Schema.optionalKey(Schema.Boolean),
          is_not_schedule: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CompletedJobSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsCompletedExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ExportableCompletedJobSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsCompletedImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          body: Schema.Array(ExportableCompletedJobSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsQueueExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ExportableQueuedJobSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsQueueImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, body: Schema.Array(ExportableQueuedJobSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          body: Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
            description: 'Array of job IDs to delete',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRecentRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          folder: Schema.optionalKey(Schema.String),
          failed_ids_kind: Schema.optionalKey(Schema.Literals(['script', 'flow', 'agent'])),
          failed_ids_path: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          window_hours: Schema.Number.check(Schema.isInt()),
          capped: Schema.Boolean.annotate({
            description:
              'the window holds more runs than were read, so counts cover the newest ones only',
          }),
          total_runs: Schema.Number.check(Schema.isInt()),
          failed_runs: Schema.Number.check(Schema.isInt()),
          failing_items: Schema.Number.check(Schema.isInt()),
          running_items: Schema.Number.check(Schema.isInt()),
          items: Schema.Array(
            Schema.Struct({
              path: Schema.String,
              kind: Schema.Literals(['script', 'flow', 'agent']),
              summary: Schema.optionalKey(Schema.String),
              status: RecentRunStatusSchema,
              failed_runs: Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'unresolved failed runs of the item over the whole window, not only those in runs',
              }),
              failed_run_ids: Schema.optionalKey(
                Schema.Array(Schema.String.check(Schema.isUUID())).annotate({
                  description:
                    'the ids of those failed runs, only for the item named by failed_ids_kind and failed_ids_path',
                }),
              ),
              runs: Schema.Array(
                Schema.Struct({
                  id: Schema.String.check(Schema.isUUID()),
                  status: RecentRunStatusSchema,
                  ran_at: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'when the run started, or was created for one that has not reported a start',
                  }),
                  duration_ms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                }),
              ),
            }),
          ),
          hidden_items: Schema.Array(RecentRunHiddenItemSchema).annotate({
            description:
              'the items the caller hid, within the folder, whether or not they ran in the window; their runs are left out of items and of every count',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRecentRunsHide: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          items: Schema.Array(
            Schema.Struct({
              kind: Schema.Literals(['script', 'flow', 'agent']),
              path: Schema.String,
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRecentRunsUnhide: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          items: Schema.Array(
            Schema.Struct({
              kind: Schema.Literals(['script', 'flow', 'agent']),
              path: Schema.String,
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          created_by: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          worker: Schema.optionalKey(Schema.String),
          parent_job: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          script_path_exact: Schema.optionalKey(Schema.String),
          script_path_start: Schema.optionalKey(Schema.String),
          schedule_path: Schema.optionalKey(Schema.String),
          script_hash: Schema.optionalKey(Schema.String),
          started_before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          started_after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          completed_before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          completed_after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_before_queue: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_after_queue: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          running: Schema.optionalKey(Schema.Boolean),
          scheduled_for_before_now: Schema.optionalKey(Schema.Boolean),
          job_kinds: Schema.optionalKey(Schema.String),
          suspended: Schema.optionalKey(Schema.Boolean),
          args: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          result: Schema.optionalKey(Schema.String),
          allow_wildcards: Schema.optionalKey(Schema.Boolean),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          trigger_kind: Schema.optionalKey(Schema.String),
          is_skipped: Schema.optionalKey(Schema.Boolean),
          resolved: Schema.optionalKey(Schema.Boolean),
          is_flow_step: Schema.optionalKey(Schema.Boolean),
          has_null_parent: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          status: Schema.optionalKey(
            Schema.Literals(['success', 'failure', 'canceled', 'skipped']),
          ),
          all_workspaces: Schema.optionalKey(Schema.Boolean),
          is_not_schedule: Schema.optionalKey(Schema.Boolean),
          excludes_entrypoint_override: Schema.optionalKey(Schema.Boolean),
          broad_filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(JobSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          no_logs: Schema.optionalKey(Schema.Boolean),
          no_code: Schema.optionalKey(Schema.Boolean),
          approval_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetRootJobIdId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsWorkerIsDrainingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetLogsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          remove_ansi_warnings: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetFlowAllLogsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetFlowAllLogsStructuredId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            job_id: Schema.String,
            label: Schema.String.annotate({
              description: "human-readable label describing the job's position in the flow tree",
            }),
            kind: Schema.String.annotate({
              description: 'job kind (script, flow, forloopflow, ...)',
            }),
            flow_step_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
            step_path: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'materialized step path (e.g. "a/b")',
              }),
            ),
            depth: Schema.Number.check(Schema.isInt()).annotate({
              description: 'depth in the flow tree (0 for the root flow job)',
            }),
            parent_module_type: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'parent module type (forloopflow, branchall, ...)',
              }),
            ),
            sibling_index: Schema.Number.check(Schema.isInt()).annotate({
              description: '1-based index of this job among siblings sharing the same step',
            }),
            sibling_count: Schema.Number.check(Schema.isInt()).annotate({
              description: 'total number of siblings sharing the same step',
            }),
            logs: Schema.String,
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetFlowAllResultsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          max_result_len: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          step: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enclosing_job: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'set when the requested job is itself a step of a larger flow run; id of the flow run directly enclosing it',
            }),
          ),
          entries: Schema.Array(
            Schema.Struct({
              job_id: Schema.String,
              label: Schema.String.annotate({
                description: "human-readable label describing the job's position in the flow tree",
              }),
              kind: Schema.String.annotate({
                description: 'job kind (script, flow, forloopflow, ...)',
              }),
              flow_step_id: Schema.optionalKey(Schema.NullOr(Schema.String)),
              step_path: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'materialized step path (e.g. "a/b")',
                }),
              ),
              depth: Schema.Number.check(Schema.isInt()).annotate({
                description: 'depth in the flow tree (0 for the root flow job)',
              }),
              parent_module_type: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'parent module type (forloopflow, branchall, ...)',
                }),
              ),
              sibling_index: Schema.Number.check(Schema.isInt()).annotate({
                description: '1-based index of this job among siblings sharing the same step',
              }),
              sibling_count: Schema.Number.check(Schema.isInt()).annotate({
                description: 'total number of siblings sharing the same step',
              }),
              status: Schema.Literals([
                'success',
                'failure',
                'canceled',
                'skipped',
                'suspended',
                'running',
                'queued',
              ]),
              success: Schema.optionalKey(Schema.Boolean),
              duration_ms: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
              ),
              started_at: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              result_prefix: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'result JSON text truncated to the per-entry budget; absent until the job has completed',
                }),
              ),
              result_length: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'full length in characters of the result JSON text (greater than the prefix length when truncated)',
                }),
              ),
            }),
          ),
          truncated: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'true when the tree has more jobs than the entry cap; entries then hold the depth-first prefix',
            }),
          ),
          scope_filtered: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "true when the caller's token is tag-scoped; steps running on other tags are omitted",
            }),
          ),
          step_error: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'set when step was provided but could not be resolved; a diagnostic listing available step ids or iteration statuses',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetCompletedLogsTailId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetArgsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsUQueueGetStartedAtByIds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, body: Schema.Array(Schema.String) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetupdateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          running: Schema.optionalKey(Schema.Boolean),
          log_offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          stream_offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          get_progress: Schema.optionalKey(Schema.Boolean),
          no_logs: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          running: Schema.optionalKey(Schema.Boolean),
          completed: Schema.optionalKey(Schema.Boolean),
          new_logs: Schema.optionalKey(Schema.String),
          log_offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          mem_peak: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          progress: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          stream_offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          new_result_stream: Schema.optionalKey(Schema.String),
          flow_status: Schema.optionalKey(FlowStatusSchema),
          workflow_as_code_status: Schema.optionalKey(WorkflowStatusSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetupdateSseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          running: Schema.optionalKey(Schema.Boolean),
          log_offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          stream_offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          get_progress: Schema.optionalKey(Schema.Boolean),
          only_result: Schema.optionalKey(Schema.Boolean),
          no_logs: Schema.optionalKey(Schema.Boolean),
          fast: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetLogFilePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetFlowDebugInfoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUCompletedGetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CompletedJobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUCompletedGetResultId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          suspended_job: Schema.optionalKey(Schema.String),
          resume_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          secret: Schema.optionalKey(Schema.String),
          approver: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUCompletedGetResultShapeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          json_path: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.String.annotate({
            description: 'the JSON type of the value (object, array, string, ...)',
          }),
          length: Schema.Number.check(Schema.isInt()).annotate({
            description: "characters in the value's JSON text",
          }),
          keys: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'up to 20 of the keys, for an object',
            }),
          ),
          item_count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'the number of elements, for a list',
            }),
          ),
          items: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                length: Schema.Number.check(Schema.isInt()),
                keys: Schema.optionalKey(Schema.Array(Schema.String)),
              }),
            ).annotate({ description: 'the first 100 elements, for a list' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUCompletedGetResultMaybeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          get_started: Schema.optionalKey(Schema.Boolean),
          wait_for_child: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          completed: Schema.Boolean,
          result: Schema.Unknown,
          success: Schema.optionalKey(Schema.Boolean),
          started: Schema.optionalKey(Schema.Boolean),
          is_skipped: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'set when the job is completed; true if it ended as skipped (also counted as success)',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUCompletedGetTimingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          created_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          started_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          duration_ms: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUDispatchEventsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            subscriber_path: Schema.String,
            asset_kind: Schema.Literals([
              's3object',
              'resource',
              'variable',
              'ducklake',
              'datatable',
              'volume',
              'dbt',
            ]),
            asset_path: Schema.String,
            outcome: Schema.Literals(['dispatched', 'join_pending', 'skipped']),
            child_job_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
            partition: Schema.optionalKey(Schema.String),
            received_inputs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            required_inputs: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            debounce_s: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            reason: Schema.optionalKey(Schema.String),
            created_at: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsAssetDispatchEdges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path_start: Schema.String,
          created_after: Schema.optionalKey(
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
        Schema.Array(
          Schema.Struct({
            producer_job_id: Schema.String.check(Schema.isUUID()),
            child_job_id: Schema.optionalKey(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Set for `dispatched`; absent for `join_pending` inputs.',
              }),
            ),
            subscriber_path: Schema.String,
            outcome: Schema.Literals(['dispatched', 'join_pending']),
            asset_kind: Schema.Literals([
              's3object',
              'resource',
              'variable',
              'ducklake',
              'datatable',
              'volume',
              'dbt',
            ]),
            asset_path: Schema.String,
            created_at: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsCompletedDeleteId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CompletedJobSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsCompletedResolve: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          job_ids: Schema.Array(Schema.String.check(Schema.isUUID())).check(
            Schema.isMaxLength(1000),
          ),
          note: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ).annotate({
              description:
                "a person's explanation of why the failure is considered handled. Enterprise-only: ignored outside enterprise",
            }),
          ),
          superseded_by: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                "id of a later successful run of the same runnable that supersedes the failure. Verified server-side, and the resulting note is the server's own wording, so it is recorded regardless of licence. A claim that cannot be verified resolves nothing",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String.check(Schema.isUUID()))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsCompletedUnresolve: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          job_ids: Schema.Array(Schema.String.check(Schema.isUUID())).check(
            Schema.isMaxLength(1000),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String.check(Schema.isUUID()))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsUQueueCancelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          reason: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsUQueueCancelPersistentPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          reason: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsUQueueForceCancelId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          reason: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsQueuePositionScheduledFor: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          scheduled_for: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The scheduled for timestamp in milliseconds',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          position: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The position in queue (1-based), null if not in queue or already running',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsQueueScheduledForId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsJobSignatureIdResumeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          resume_id: Schema.Number.check(Schema.isInt()),
          approver: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsResumeUrlsIdResumeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          resume_id: Schema.Number.check(Schema.isInt()),
          approver: Schema.optionalKey(Schema.String),
          flow_level: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          approvalPage: Schema.String,
          resume: Schema.String,
          cancel: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsWacApprovalUrlsIdStepKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          step_key: Schema.String,
          approver: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          approvalPage: Schema.String,
          resume: Schema.String,
          cancel: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsSlackApprovalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          approver: Schema.optionalKey(Schema.String),
          message: Schema.optionalKey(Schema.String),
          slack_resource_path: Schema.String,
          channel_id: Schema.String,
          flow_step_id: Schema.String,
          default_args_json: Schema.optionalKey(Schema.String),
          dynamic_enums_json: Schema.optionalKey(Schema.String),
          resume_button_text: Schema.optionalKey(Schema.String),
          cancel_button_text: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsTeamsApprovalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          approver: Schema.optionalKey(Schema.String),
          message: Schema.optionalKey(Schema.String),
          team_name: Schema.String,
          channel_name: Schema.String,
          flow_step_id: Schema.String,
          default_args_json: Schema.optionalKey(Schema.String),
          dynamic_enums_json: Schema.optionalKey(Schema.String),
          resume_button_text: Schema.optionalKey(Schema.String),
          cancel_button_text: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsUFlowResumeSuspendedJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          job_id: Schema.String.check(Schema.isUUID()),
          payload: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                "payload to send to the resumed job. On a denial, a string `reason` in it is shown in the step's error and the audit log.\n",
            }),
          ),
          approval_token: Schema.optionalKey(
            Schema.String.annotate({ description: 'approval token for unauthenticated access' }),
          ),
          approved: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description: 'whether to approve (true) or cancel (false) the job',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUFlowApprovalInfoJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          job_id: Schema.String.check(Schema.isUUID()),
          token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flow_id: Schema.String.check(Schema.isUUID()),
          form_schema: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'form schema for the approval step' }),
          ),
          description: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'description of the approval step' }),
          ),
          approval_conditions: Schema.optionalKey(
            Schema.Struct({
              user_auth_required: Schema.Boolean,
              user_groups_required: Schema.Array(Schema.String),
              self_approval_disabled: Schema.Boolean,
            }),
          ),
          can_approve: Schema.Boolean.annotate({
            description: 'whether the current user/token holder can approve',
          }),
          user_auth_required: Schema.Boolean.annotate({
            description: 'whether user authentication is required to approve',
          }),
          hide_cancel: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'whether to hide the cancel button in the UI' }),
          ),
          skin: Schema.Literals(['detailed', 'minimal']).annotate({
            description: 'how the approval page presents the request',
          }),
          step_summary: Schema.optionalKey(
            Schema.String.annotate({
              description: 'summary of the approval step, for the page title',
            }),
          ),
          flow_summary: Schema.optionalKey(
            Schema.String.annotate({
              description: 'summary of the flow or workflow the approval belongs to',
            }),
          ),
          required_events: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'approvals the step requires; absent for a workflow as code',
            }),
          ),
          approvers: Schema.Array(
            Schema.Struct({
              resume_id: Schema.Number.check(Schema.isInt()),
              approver: Schema.String,
              approved_at: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              approved: Schema.optionalKey(Schema.Boolean),
            }),
          ),
          view_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Share-read-link token for the flow. An authenticated workspace member can append it as a `view_token` query param on the run page to read a flow they don't otherwise have access to.",
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUResumeIdResumeIdSignature: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          payload: Schema.optionalKey(Schema.String),
          resume_id: Schema.Number.check(Schema.isInt()),
          signature: Schema.String,
          approver: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsUResumeIdResumeIdSignature: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          resume_id: Schema.Number.check(Schema.isInt()),
          signature: Schema.String,
          approver: Schema.optionalKey(Schema.String),
          body: Schema.Struct({}),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsFlowUserStatesIdKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          key: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsFlowUserStatesIdKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          key: Schema.String,
          body: Schema.Unknown,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsFlowResumeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          body: Schema.Struct({}),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUCancelIdResumeIdSignature: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          resume_id: Schema.Number.check(Schema.isInt()),
          signature: Schema.String,
          approver: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsUCancelIdResumeIdSignature: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          resume_id: Schema.Number.check(Schema.isInt()),
          signature: Schema.String,
          approver: Schema.optionalKey(Schema.String),
          body: Schema.Struct({}),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetFlowIdResumeIdSignature: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          resume_id: Schema.Number.check(Schema.isInt()),
          signature: Schema.String,
          approver: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job: JobSchema,
          approvers: Schema.Array(
            Schema.Struct({
              resume_id: Schema.Number.check(Schema.isInt()),
              approver: Schema.String,
              approved_at: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              approved: Schema.optionalKey(Schema.Boolean),
            }),
          ),
          view_token: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Share-read-link token for the parent flow. An authenticated workspace member can append it as a `view_token` query param on the run page to read a flow they don't otherwise have access to.",
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSchedulesCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String.annotate({
            description:
              'The unique Windmill path for this schedule. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`.',
          }),
          schedule: Schema.String.annotate({
            description:
              "Cron expression with 6 fields (seconds, minutes, hours, day of month, month, day of week). Example '0 0 12 * * *' for daily at noon",
          }),
          timezone: Schema.String.annotate({
            description:
              "IANA timezone for the schedule (e.g., 'UTC', 'Europe/Paris', 'America/New_York')",
          }),
          script_path: Schema.String.annotate({
            description: 'Path to the script or flow to execute when triggered',
          }),
          is_flow: Schema.Boolean.annotate({
            description: 'True if script_path points to a flow, false if it points to a script',
          }),
          args: Schema.NullOr(ScriptArgsSchema),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the schedule is currently active and will trigger jobs',
            }),
          ),
          on_failure: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Path to a script or flow to run when the scheduled job fails',
            }),
          ),
          on_failure_times: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description:
                'Number of consecutive failures before the on_failure handler is triggered (default 1)',
            }),
          ),
          on_failure_exact: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'If true, trigger on_failure handler only on exactly N failures, not on every failure after N',
            }),
          ),
          on_failure_extra_args: Schema.optionalKey(Schema.NullOr(ScriptArgsSchema)),
          on_recovery: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Path to a script or flow to run when the schedule recovers after failures',
            }),
          ),
          on_recovery_times: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description:
                'Number of consecutive successes before the on_recovery handler is triggered (default 1)',
            }),
          ),
          on_recovery_extra_args: Schema.optionalKey(Schema.NullOr(ScriptArgsSchema)),
          on_success: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Path to a script or flow to run after each successful execution',
            }),
          ),
          on_success_extra_args: Schema.optionalKey(Schema.NullOr(ScriptArgsSchema)),
          ws_error_handler_muted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If true, the workspace-level error handler will not be triggered for this schedule's failures",
            }),
          ),
          retry: Schema.optionalKey(Schema.NullOr(RetrySchema)),
          no_flow_overlap: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If true, skip this schedule's execution if the previous run is still in progress (prevents concurrent runs)",
            }),
          ),
          summary: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Short summary describing the purpose of this schedule',
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Detailed description of what this schedule does',
            }),
          ),
          tag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Worker tag to route jobs to specific worker groups',
            }),
          ),
          paused_until: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'ISO 8601 datetime until which the schedule is paused. Schedule resumes automatically after this time',
            }),
          ),
          cron_version: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Cron parser version. Use 'v2' for extended syntax with additional features",
            }),
          ),
          dynamic_skip: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Path to a script that validates scheduled datetimes. Receives scheduled_for datetime and returns boolean to skip (true) or run (false)',
            }),
          ),
          permissioned_as: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user or group this schedule runs as. Used during deployment to preserve the original schedule owner.',
            }),
          ),
          preserve_permissioned_as: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            }),
          ),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSchedulesUpdatePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          schedule: Schema.String.annotate({
            description:
              "Cron expression with 6 fields (seconds, minutes, hours, day of month, month, day of week). Example '0 0 12 * * *' for daily at noon",
          }),
          timezone: Schema.String.annotate({
            description:
              "IANA timezone for the schedule (e.g., 'UTC', 'Europe/Paris', 'America/New_York')",
          }),
          args: Schema.NullOr(ScriptArgsSchema),
          on_failure: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Path to a script or flow to run when the scheduled job fails',
            }),
          ),
          on_failure_times: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description:
                'Number of consecutive failures before the on_failure handler is triggered (default 1)',
            }),
          ),
          on_failure_exact: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'If true, trigger on_failure handler only on exactly N failures, not on every failure after N',
            }),
          ),
          on_failure_extra_args: Schema.optionalKey(Schema.NullOr(ScriptArgsSchema)),
          on_recovery: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Path to a script or flow to run when the schedule recovers after failures',
            }),
          ),
          on_recovery_times: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description:
                'Number of consecutive successes before the on_recovery handler is triggered (default 1)',
            }),
          ),
          on_recovery_extra_args: Schema.optionalKey(Schema.NullOr(ScriptArgsSchema)),
          on_success: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Path to a script or flow to run after each successful execution',
            }),
          ),
          on_success_extra_args: Schema.optionalKey(Schema.NullOr(ScriptArgsSchema)),
          ws_error_handler_muted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If true, the workspace-level error handler will not be triggered for this schedule's failures",
            }),
          ),
          retry: Schema.optionalKey(Schema.NullOr(RetrySchema)),
          no_flow_overlap: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "If true, skip this schedule's execution if the previous run is still in progress (prevents concurrent runs)",
            }),
          ),
          summary: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Short summary describing the purpose of this schedule',
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Detailed description of what this schedule does',
            }),
          ),
          tag: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Worker tag to route jobs to specific worker groups',
            }),
          ),
          paused_until: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'ISO 8601 datetime until which the schedule is paused. Schedule resumes automatically after this time',
            }),
          ),
          cron_version: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Cron parser version. Use 'v2' for extended syntax with additional features",
            }),
          ),
          dynamic_skip: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Path to a script that validates scheduled datetimes. Receives scheduled_for datetime and returns boolean to skip (true) or run (false)',
            }),
          ),
          permissioned_as: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "The user or group this schedule runs as (e.g., 'u/admin' or 'g/mygroup'). Only admins and wm_deployers can set this via preserve_permissioned_as.",
            }),
          ),
          preserve_permissioned_as: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                "If true and user is admin/wm_deployers, preserve the provided permissioned_as instead of using the deploying user's identity",
            }),
          ),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSchedulesSetenabledPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          enabled: Schema.Boolean,
          force: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Bypass the parent-state conflict warning when enabling a schedule in a fork whose parent has the same path enabled.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceSchedulesDeletePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSchedulesGetPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          get_draft: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = ScheduleSchema
          const M1 = UserDraftOverlaySchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSchedulesExistsPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSchedulesList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          args: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
          is_flow: Schema.optionalKey(Schema.Boolean),
          path_start: Schema.optionalKey(Schema.String),
          schedule_path: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          summary: Schema.optionalKey(Schema.String),
          broad_filter: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          include_draft_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ScheduleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSchedulesListWithJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ScheduleWJobsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSchedulesSetdefaulthandler: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          handler_type: Schema.Literals(['error', 'recovery', 'success']),
          override_existing: Schema.Boolean,
          path: Schema.optionalKey(Schema.String),
          extra_args: Schema.optionalKey(Schema.Struct({})),
          number_of_occurence: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          number_of_occurence_exact: Schema.optionalKey(Schema.Boolean),
          workspace_handler_muted: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOpenapiGenerate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          info: Schema.optionalKey(OpenapiV3InfoSchema),
          url: Schema.optionalKey(Schema.String),
          openapi_spec_format: Schema.optionalKey(OpenapiSpecFormatSchema),
          http_route_filters: Schema.optionalKey(Schema.Array(OpenapiHttpRouteFiltersSchema)),
          webhook_filters: Schema.optionalKey(Schema.Array(WebhookFiltersSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOpenapiDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          info: Schema.optionalKey(OpenapiV3InfoSchema),
          url: Schema.optionalKey(Schema.String),
          openapi_spec_format: Schema.optionalKey(OpenapiSpecFormatSchema),
          http_route_filters: Schema.optionalKey(Schema.Array(OpenapiHttpRouteFiltersSchema)),
          webhook_filters: Schema.optionalKey(Schema.Array(WebhookFiltersSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHttpTriggersCreateMany: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, body: Schema.Array(NewHttpTriggerSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHttpTriggersCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String.annotate({
            description:
              'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
          }),
          script_path: Schema.String.annotate({
            description: 'Path to the script or flow to execute when triggered',
          }),
          route_path: Schema.String.annotate({
            description:
              "The URL route path that will trigger this endpoint (e.g., 'api/myendpoint'). Must NOT start with a /.",
          }),
          workspaced_route: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, the route includes the workspace ID in the path',
            }),
          ),
          summary: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Short summary describing the purpose of this trigger',
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Detailed description of what this trigger does',
            }),
          ),
          static_asset_config: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                s3: Schema.String.annotate({ description: 'S3 bucket path for static assets' }),
                storage: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Storage path for static assets' }),
                ),
                filename: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Filename for the static asset' }),
                ),
              }),
            ).annotate({
              description:
                'Configuration for serving static assets (s3 bucket, storage path, filename)',
            }),
          ),
          is_flow: Schema.Boolean.annotate({
            description: 'True if script_path points to a flow, false if it points to a script',
          }),
          http_method: HttpMethodSchema.annotate({
            description: 'HTTP method (get, post, put, delete, patch) that triggers this endpoint',
          }),
          authentication_resource_path: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Path to the resource containing authentication configuration (for api_key, basic_http, custom_script, signature methods)',
            }),
          ),
          is_async: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Deprecated, use request_type instead' }),
          ),
          request_type: Schema.optionalKey(
            HttpRequestTypeSchema.annotate({
              description:
                "How the request is handled - 'sync' waits for result, 'async' returns job ID immediately, 'sync_sse' streams results via Server-Sent Events",
            }),
          ),
          authentication_method: AuthenticationMethodSchema.annotate({
            description:
              "How requests are authenticated - 'none' (public), 'windmill' (Windmill token), 'api_key', 'basic_http', 'custom_script', 'signature'",
          }),
          is_static_website: Schema.Boolean.annotate({
            description: 'If true, serves static files from S3/storage instead of running a script',
          }),
          wrap_body: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "If true, wraps the request body in a 'body' parameter",
            }),
          ),
          mode: Schema.optionalKey(TriggerModeSchema),
          raw_string: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, passes the request body as a raw string instead of parsing as JSON',
            }),
          ),
          allowed_origins: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 256, {
                    expected: 'a string of at most 256 characters',
                  }),
                ),
              ).check(Schema.isMaxLength(100)),
            ).annotate({
              description:
                "Origins allowed to call this route cross-origin, matched against the request's Origin header (ignoring case) and echoed back on a match. When set, the list governs both the preflight and the response, overriding any Access-Control-Allow-Origin the runnable returns via wm_headers. Use ['*'] to opt out of any restriction, including the http_route_default_allowed_origins instance setting. An empty list is not a configuration and resolves exactly as null does. When null, the instance setting applies, or Access-Control-Allow-Origin: * if it is unset. Ignored on a static website, which has no authentication of its own and so hands out public files: restricting which browsers may read them protects nothing while breaking cross-origin webfonts and fetches. A single-file static asset is not exempt, since it can carry an authentication_method.",
            }),
          ),
          error_handler_path: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
            }),
          ),
          error_handler_args: Schema.optionalKey(
            ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler' }),
          ),
          retry: Schema.optionalKey(
            RetrySchema.annotate({ description: 'Retry configuration for failed executions' }),
          ),
          permissioned_as: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            }),
          ),
          preserve_permissioned_as: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            }),
          ),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHttpTriggersUpdatePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            workspace: Schema.String,
            path: Schema.String,
            script_path: Schema.String.annotate({
              description: 'Path to the script or flow to execute when triggered',
            }),
            route_path: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The URL route path that will trigger this endpoint (e.g., 'api/myendpoint'). Must NOT start with a /.",
              }),
            ),
            summary: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Short summary describing the purpose of this trigger',
              }),
            ),
            description: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Detailed description of what this trigger does',
              }),
            ),
            workspaced_route: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'If true, the route includes the workspace ID in the path',
              }),
            ),
            static_asset_config: Schema.optionalKey(
              Schema.NullOr(
                Schema.Struct({
                  s3: Schema.String.annotate({ description: 'S3 bucket path for static assets' }),
                  storage: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Storage path for static assets' }),
                  ),
                  filename: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Filename for the static asset' }),
                  ),
                }),
              ).annotate({
                description:
                  'Configuration for serving static assets (s3 bucket, storage path, filename)',
              }),
            ),
            authentication_resource_path: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'Path to the resource containing authentication configuration (for api_key, basic_http, custom_script, signature methods)',
              }),
            ),
            is_flow: Schema.Boolean.annotate({
              description: 'True if script_path points to a flow, false if it points to a script',
            }),
            http_method: HttpMethodSchema.annotate({
              description:
                'HTTP method (get, post, put, delete, patch) that triggers this endpoint',
            }),
            is_async: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Deprecated, use request_type instead' }),
            ),
            request_type: Schema.optionalKey(
              HttpRequestTypeSchema.annotate({
                description:
                  "How the request is handled - 'sync' waits for result, 'async' returns job ID immediately, 'sync_sse' streams results via Server-Sent Events",
              }),
            ),
            authentication_method: AuthenticationMethodSchema.annotate({
              description:
                "How requests are authenticated - 'none' (public), 'windmill' (Windmill token), 'api_key', 'basic_http', 'custom_script', 'signature'",
            }),
            is_static_website: Schema.Boolean.annotate({
              description:
                'If true, serves static files from S3/storage instead of running a script',
            }),
            wrap_body: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: "If true, wraps the request body in a 'body' parameter",
              }),
            ),
            raw_string: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'If true, passes the request body as a raw string instead of parsing as JSON',
              }),
            ),
            allowed_origins: Schema.optionalKey(
              Schema.NullOr(
                Schema.Array(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 256, {
                      expected: 'a string of at most 256 characters',
                    }),
                  ),
                ).check(Schema.isMaxLength(100)),
              ).annotate({
                description:
                  "Origins allowed to call this route cross-origin, matched against the request's Origin header (ignoring case) and echoed back on a match. When set, the list governs both the preflight and the response, overriding any Access-Control-Allow-Origin the runnable returns via wm_headers. Use ['*'] to opt out of any restriction, including the http_route_default_allowed_origins instance setting. An empty list is not a configuration and resolves exactly as null does. When null, the instance setting applies, or Access-Control-Allow-Origin: * if it is unset. Ignored on a static website, which has no authentication of its own and so hands out public files: restricting which browsers may read them protects nothing while breaking cross-origin webfonts and fetches. A single-file static asset is not exempt, since it can carry an authentication_method.",
              }),
            ),
            error_handler_path: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
              }),
            ),
            error_handler_args: Schema.optionalKey(
              ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler' }),
            ),
            retry: Schema.optionalKey(
              RetrySchema.annotate({ description: 'Retry configuration for failed executions' }),
            ),
            permissioned_as: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
              }),
            ),
            preserve_permissioned_as: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
              }),
            ),
            labels: Schema.optionalKey(Schema.Array(Schema.String)),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['kind'].every((key) => key in input))),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceHttpTriggersDeletePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceHttpTriggersGetPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          get_draft: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = HttpTriggerSchema
          const M1 = UserDraftOverlaySchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceHttpTriggersList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          path: Schema.optionalKey(Schema.String),
          is_flow: Schema.optionalKey(Schema.Boolean),
          path_start: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          include_draft_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(HttpTriggerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceHttpTriggersExistsPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHttpTriggersRouteExists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          route_path: Schema.String,
          http_method: HttpMethodSchema,
          trigger_path: Schema.optionalKey(Schema.String),
          workspaced_route: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHttpTriggersSetmodePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          mode: TriggerModeSchema,
          force: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWebsocketTriggersCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String.annotate({
            description:
              'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
          }),
          script_path: Schema.String.annotate({
            description: 'Path to the script or flow to execute when a message is received',
          }),
          is_flow: Schema.Boolean.annotate({
            description: 'True if script_path points to a flow, false if it points to a script',
          }),
          url: Schema.String.annotate({
            description:
              'The WebSocket URL to connect to (can be a static URL or computed by a runnable)',
          }),
          mode: Schema.optionalKey(TriggerModeSchema),
          filters: Schema.Array(TriggerFilterSchema).annotate({
            description:
              'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
          }),
          filter_logic: Schema.Literals(['and', 'or'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('and')))
            .annotate({
              description:
                "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
            }),
          run_on_filter_error: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
          }),
          initial_messages: Schema.optionalKey(
            Schema.NullOr(Schema.Array(WebsocketTriggerInitialMessageSchema)).annotate({
              description:
                'Messages to send immediately after connecting (can be raw strings or computed by runnables)',
            }),
          ),
          url_runnable_args: Schema.optionalKey(
            Schema.NullOr(ScriptArgsSchema).annotate({
              description: 'Arguments to pass to the script/flow that computes the WebSocket URL',
            }),
          ),
          can_return_message: Schema.Boolean.annotate({
            description:
              'If true, the script can return a message to send back through the WebSocket',
          }),
          can_return_error_result: Schema.Boolean.annotate({
            description: 'If true, error results are sent back through the WebSocket',
          }),
          heartbeat: Schema.optionalKey(
            Schema.NullOr(WebsocketHeartbeatSchema).annotate({
              description: 'Optional periodic heartbeat message configuration',
            }),
          ),
          error_handler_path: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
            }),
          ),
          error_handler_args: Schema.optionalKey(
            ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler' }),
          ),
          retry: Schema.optionalKey(
            RetrySchema.annotate({ description: 'Retry configuration for failed executions' }),
          ),
          permissioned_as: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            }),
          ),
          preserve_permissioned_as: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            }),
          ),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWebsocketTriggersUpdatePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          url: Schema.String.annotate({
            description:
              'The WebSocket URL to connect to (can be a static URL or computed by a runnable)',
          }),
          script_path: Schema.String.annotate({
            description: 'Path to the script or flow to execute when a message is received',
          }),
          is_flow: Schema.Boolean.annotate({
            description: 'True if script_path points to a flow, false if it points to a script',
          }),
          filters: Schema.Array(TriggerFilterSchema).annotate({
            description:
              'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
          }),
          filter_logic: Schema.Literals(['and', 'or'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('and')))
            .annotate({
              description:
                "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
            }),
          run_on_filter_error: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
          }),
          initial_messages: Schema.optionalKey(
            Schema.NullOr(Schema.Array(WebsocketTriggerInitialMessageSchema)).annotate({
              description:
                'Messages to send immediately after connecting (can be raw strings or computed by runnables)',
            }),
          ),
          url_runnable_args: Schema.optionalKey(
            Schema.NullOr(ScriptArgsSchema).annotate({
              description: 'Arguments to pass to the script/flow that computes the WebSocket URL',
            }),
          ),
          can_return_message: Schema.Boolean.annotate({
            description:
              'If true, the script can return a message to send back through the WebSocket',
          }),
          can_return_error_result: Schema.Boolean.annotate({
            description: 'If true, error results are sent back through the WebSocket',
          }),
          heartbeat: Schema.optionalKey(
            Schema.NullOr(WebsocketHeartbeatSchema).annotate({
              description: 'Optional periodic heartbeat message configuration',
            }),
          ),
          error_handler_path: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
            }),
          ),
          error_handler_args: Schema.optionalKey(
            ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler' }),
          ),
          retry: Schema.optionalKey(
            RetrySchema.annotate({ description: 'Retry configuration for failed executions' }),
          ),
          permissioned_as: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            }),
          ),
          preserve_permissioned_as: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            }),
          ),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceWebsocketTriggersDeletePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWebsocketTriggersGetPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          get_draft: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = WebsocketTriggerSchema
          const M1 = UserDraftOverlaySchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWebsocketTriggersList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          path: Schema.optionalKey(Schema.String),
          is_flow: Schema.optionalKey(Schema.Boolean),
          path_start: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          include_draft_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(WebsocketTriggerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWebsocketTriggersExistsPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWebsocketTriggersSetmodePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          mode: TriggerModeSchema,
          force: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWebsocketTriggersTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          url: Schema.String,
          url_runnable_args: Schema.optionalKey(ScriptArgsSchema),
          can_return_message: Schema.Boolean,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceKafkaTriggersCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String.annotate({
            description:
              'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
          }),
          script_path: Schema.String.annotate({
            description: 'Path to the script or flow to execute when a message is received',
          }),
          is_flow: Schema.Boolean.annotate({
            description: 'True if script_path points to a flow, false if it points to a script',
          }),
          kafka_resource_path: Schema.String.annotate({
            description: 'Path to the Kafka resource containing connection configuration',
          }),
          group_id: Schema.String.annotate({
            description: 'Kafka consumer group ID for this trigger',
          }),
          topics: Schema.Array(Schema.String).annotate({
            description: 'Array of Kafka topic names to subscribe to',
          }),
          filters: Schema.Array(TriggerFilterSchema).annotate({
            description:
              'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
          }),
          filter_logic: Schema.Literals(['and', 'or'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('and')))
            .annotate({
              description:
                "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
            }),
          run_on_filter_error: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
          }),
          auto_offset_reset: Schema.Literals(['latest', 'earliest'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('latest')))
            .annotate({
              description: 'Initial offset behavior when consumer group has no committed offset.',
            }),
          auto_commit: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'When true (default), offsets are committed automatically after receiving each message. When false, you must manually commit offsets using the commit_offsets endpoint.',
          }),
          mode: Schema.optionalKey(TriggerModeSchema),
          error_handler_path: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
            }),
          ),
          error_handler_args: Schema.optionalKey(
            ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler' }),
          ),
          retry: Schema.optionalKey(
            RetrySchema.annotate({ description: 'Retry configuration for failed executions' }),
          ),
          permissioned_as: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            }),
          ),
          preserve_permissioned_as: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            }),
          ),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceKafkaTriggersUpdatePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          kafka_resource_path: Schema.String.annotate({
            description: 'Path to the Kafka resource containing connection configuration',
          }),
          group_id: Schema.String.annotate({
            description: 'Kafka consumer group ID for this trigger',
          }),
          topics: Schema.Array(Schema.String).annotate({
            description: 'Array of Kafka topic names to subscribe to',
          }),
          filters: Schema.Array(TriggerFilterSchema).annotate({
            description:
              'Filters to match incoming messages (only matching messages trigger the script). Each entry is either a leaf `{key, value}` (top-level field) or `{path, value}` (dotted path into nested objects), or a group `{any_of: [...]}` / `{all_of: [...]}` / `{none_of: [...]}` nesting more entries. Entries at the top level are combined with `filter_logic`.',
          }),
          filter_logic: Schema.Literals(['and', 'or'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('and')))
            .annotate({
              description:
                "Logic to apply when evaluating the top-level filters. 'and' requires all of them to match, 'or' requires any of them to match. Nested `any_of`/`all_of`/`none_of` groups carry their own logic.",
            }),
          run_on_filter_error: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether a message the filters cannot read (not UTF-8, or not JSON) still runs the target, as if the trigger had no filters. A preprocessor then finds the reason in `event.filter_error`. When false, such a message is skipped.',
          }),
          auto_offset_reset: Schema.Literals(['latest', 'earliest'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('latest')))
            .annotate({
              description: 'Initial offset behavior when consumer group has no committed offset.',
            }),
          auto_commit: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'When true (default), offsets are committed automatically after receiving each message. When false, you must manually commit offsets using the commit_offsets endpoint.',
          }),
          script_path: Schema.String.annotate({
            description: 'Path to the script or flow to execute when a message is received',
          }),
          is_flow: Schema.Boolean.annotate({
            description: 'True if script_path points to a flow, false if it points to a script',
          }),
          error_handler_path: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
            }),
          ),
          error_handler_args: Schema.optionalKey(
            ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler' }),
          ),
          retry: Schema.optionalKey(
            RetrySchema.annotate({ description: 'Retry configuration for failed executions' }),
          ),
          permissioned_as: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            }),
          ),
          preserve_permissioned_as: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            }),
          ),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceKafkaTriggersDeletePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceKafkaTriggersGetPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          get_draft: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = KafkaTriggerSchema
          const M1 = UserDraftOverlaySchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceKafkaTriggersList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          path: Schema.optionalKey(Schema.String),
          is_flow: Schema.optionalKey(Schema.Boolean),
          path_start: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          include_draft_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(KafkaTriggerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceKafkaTriggersExistsPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceKafkaTriggersSetmodePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          mode: TriggerModeSchema,
          force: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceKafkaTriggersTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, connection: Schema.Struct({}) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceKafkaTriggersResetOffsetsPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceKafkaTriggersCommitOffsetsPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          topic: Schema.String,
          partition: Schema.Number.check(Schema.isInt32()),
          offset: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNatsTriggersCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String.annotate({
            description:
              'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
          }),
          script_path: Schema.String.annotate({
            description: 'Path to the script or flow to execute when a message is received',
          }),
          is_flow: Schema.Boolean.annotate({
            description: 'True if script_path points to a flow, false if it points to a script',
          }),
          nats_resource_path: Schema.String.annotate({
            description: 'Path to the NATS resource containing connection configuration',
          }),
          use_jetstream: Schema.Boolean.annotate({
            description: 'If true, uses NATS JetStream for durable message delivery',
          }),
          stream_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'JetStream stream name (required when use_jetstream is true)',
            }),
          ),
          consumer_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'JetStream consumer name (required when use_jetstream is true)',
            }),
          ),
          subjects: Schema.Array(Schema.String).annotate({
            description: 'Array of NATS subjects to subscribe to',
          }),
          mode: Schema.optionalKey(TriggerModeSchema),
          error_handler_path: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
            }),
          ),
          error_handler_args: Schema.optionalKey(
            ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler' }),
          ),
          retry: Schema.optionalKey(
            RetrySchema.annotate({ description: 'Retry configuration for failed executions' }),
          ),
          permissioned_as: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            }),
          ),
          preserve_permissioned_as: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            }),
          ),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNatsTriggersUpdatePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          nats_resource_path: Schema.String.annotate({
            description: 'Path to the NATS resource containing connection configuration',
          }),
          use_jetstream: Schema.Boolean.annotate({
            description: 'If true, uses NATS JetStream for durable message delivery',
          }),
          stream_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'JetStream stream name (required when use_jetstream is true)',
            }),
          ),
          consumer_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'JetStream consumer name (required when use_jetstream is true)',
            }),
          ),
          subjects: Schema.Array(Schema.String).annotate({
            description: 'Array of NATS subjects to subscribe to',
          }),
          script_path: Schema.String.annotate({
            description: 'Path to the script or flow to execute when a message is received',
          }),
          is_flow: Schema.Boolean.annotate({
            description: 'True if script_path points to a flow, false if it points to a script',
          }),
          error_handler_path: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
            }),
          ),
          error_handler_args: Schema.optionalKey(
            ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler' }),
          ),
          retry: Schema.optionalKey(
            RetrySchema.annotate({ description: 'Retry configuration for failed executions' }),
          ),
          permissioned_as: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            }),
          ),
          preserve_permissioned_as: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            }),
          ),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceNatsTriggersDeletePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNatsTriggersGetPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          get_draft: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = NatsTriggerSchema
          const M1 = UserDraftOverlaySchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNatsTriggersList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          path: Schema.optionalKey(Schema.String),
          is_flow: Schema.optionalKey(Schema.Boolean),
          path_start: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          include_draft_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NatsTriggerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNatsTriggersExistsPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNatsTriggersSetmodePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          mode: TriggerModeSchema,
          force: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNatsTriggersTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, connection: Schema.Struct({}) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSqsTriggersCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          queue_url: Schema.String.annotate({
            description: 'The full URL of the AWS SQS queue to poll for messages',
          }),
          aws_auth_resource_type: AwsAuthResourceTypeSchema.annotate({
            description:
              "Authentication type - 'credentials' for access key/secret, 'oidc' for OpenID Connect",
          }),
          aws_resource_path: Schema.String.annotate({
            description: 'Path to the AWS resource containing credentials or OIDC configuration',
          }),
          message_attributes: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description: 'Array of SQS message attribute names to include with each message',
            }),
          ),
          path: Schema.String.annotate({
            description:
              'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
          }),
          script_path: Schema.String.annotate({
            description: 'Path to the script or flow to execute when a message is received',
          }),
          is_flow: Schema.Boolean.annotate({
            description: 'True if script_path points to a flow, false if it points to a script',
          }),
          mode: Schema.optionalKey(TriggerModeSchema),
          error_handler_path: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
            }),
          ),
          error_handler_args: Schema.optionalKey(
            ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler' }),
          ),
          retry: Schema.optionalKey(
            RetrySchema.annotate({ description: 'Retry configuration for failed executions' }),
          ),
          permissioned_as: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            }),
          ),
          preserve_permissioned_as: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            }),
          ),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSqsTriggersUpdatePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            workspace: Schema.String,
            path: Schema.String,
            queue_url: Schema.String.annotate({
              description: 'The full URL of the AWS SQS queue to poll for messages',
            }),
            aws_auth_resource_type: AwsAuthResourceTypeSchema.annotate({
              description:
                "Authentication type - 'credentials' for access key/secret, 'oidc' for OpenID Connect",
            }),
            aws_resource_path: Schema.String.annotate({
              description: 'Path to the AWS resource containing credentials or OIDC configuration',
            }),
            message_attributes: Schema.optionalKey(
              Schema.NullOr(Schema.Array(Schema.String)).annotate({
                description: 'Array of SQS message attribute names to include with each message',
              }),
            ),
            script_path: Schema.String.annotate({
              description: 'Path to the script or flow to execute when a message is received',
            }),
            is_flow: Schema.Boolean.annotate({
              description: 'True if script_path points to a flow, false if it points to a script',
            }),
            mode: Schema.optionalKey(TriggerModeSchema),
            error_handler_path: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
              }),
            ),
            error_handler_args: Schema.optionalKey(
              ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler' }),
            ),
            retry: Schema.optionalKey(
              RetrySchema.annotate({ description: 'Retry configuration for failed executions' }),
            ),
            permissioned_as: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
              }),
            ),
            preserve_permissioned_as: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
              }),
            ),
            labels: Schema.optionalKey(Schema.Array(Schema.String)),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['enabled'].every((key) => key in input))),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceSqsTriggersDeletePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSqsTriggersGetPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          get_draft: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = SqsTriggerSchema
          const M1 = UserDraftOverlaySchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSqsTriggersList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          path: Schema.optionalKey(Schema.String),
          is_flow: Schema.optionalKey(Schema.Boolean),
          path_start: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          include_draft_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SqsTriggerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSqsTriggersExistsPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSqsTriggersSetmodePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          mode: TriggerModeSchema,
          force: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSqsTriggersTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, connection: Schema.Struct({}) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersIntegrationsList: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(WorkspaceIntegrationsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersIntegrationsWorkspaceApps: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(NativeServiceNameSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersIntegrationsServiceNameRequiredScopes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, service_name: NativeServiceNameSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersIntegrationsServiceNameExists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, service_name: NativeServiceNameSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNativeTriggersIntegrationsServiceNameCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          service_name: NativeServiceNameSchema,
          client_id: Schema.String.annotate({
            description: 'The OAuth client ID for the workspace',
          }),
          client_secret: Schema.String.annotate({
            description: 'The OAuth client secret for the workspace',
          }),
          base_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate(
            { description: 'The base URL of the workspace' },
          ),
          redirect_uri: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'The redirect URI registered on the OAuth app. Absent for an app saved before it was stored, which uses the workspace settings page.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNativeTriggersIntegrationsServiceNameGenerateConnectUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          service_name: NativeServiceNameSchema,
          scopes: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersIntegrationsServiceNameInstanceSharingAvailable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, service_name: NativeServiceNameSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersIntegrationsServiceNameConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, service_name: NativeServiceNameSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NativeTriggerConnectionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceNativeTriggersIntegrationsServiceNameConnectionsDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          service_name: NativeServiceNameSchema,
          path: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNativeTriggersIntegrationsServiceNameWorkspaceConnection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          service_name: NativeServiceNameSchema,
          path: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The connection to share, or null to stop sharing',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceNativeTriggersIntegrationsServiceNameDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, service_name: NativeServiceNameSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNativeTriggersIntegrationsServiceNameCallback: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          service_name: NativeServiceNameSchema,
          code: Schema.String,
          state: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNativeTriggersServiceNameCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          service_name: NativeServiceNameSchema,
          script_path: Schema.String.annotate({
            description: 'The path to the script or flow that will be triggered',
          }),
          is_flow: Schema.Boolean.annotate({
            description: 'Whether the trigger targets a flow (true) or a script (false)',
          }),
          service_config: Schema.Unknown.annotate({
            description: 'Service-specific configuration (e.g., event types, filters)',
          }),
          summary: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Short summary to be displayed when listed',
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether the trigger starts a job when it fires. Honoured on create only, so a trigger can be registered already paused; an update ignores it and setenabled is the only way to change an existing trigger's state. Defaults to true.",
            }),
          ),
          connection_path: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Path of the connection the trigger acts through. Honoured on create only; an update keeps the trigger's connection. When omitted on create, the caller's only usable connection for the service is used.",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateTriggerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNativeTriggersServiceNameUpdateExternalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          service_name: NativeServiceNameSchema,
          external_id: Schema.String,
          script_path: Schema.String.annotate({
            description: 'The path to the script or flow that will be triggered',
          }),
          is_flow: Schema.Boolean.annotate({
            description: 'Whether the trigger targets a flow (true) or a script (false)',
          }),
          service_config: Schema.Unknown.annotate({
            description: 'Service-specific configuration (e.g., event types, filters)',
          }),
          summary: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Short summary to be displayed when listed',
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Whether the trigger starts a job when it fires. Honoured on create only, so a trigger can be registered already paused; an update ignores it and setenabled is the only way to change an existing trigger's state. Defaults to true.",
            }),
          ),
          connection_path: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Path of the connection the trigger acts through. Honoured on create only; an update keeps the trigger's connection. When omitted on create, the caller's only usable connection for the service is used.",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersServiceNameGetExternalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          service_name: NativeServiceNameSchema,
          external_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NativeTriggerWithExternalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceNativeTriggersServiceNameDeleteExternalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          service_name: NativeServiceNameSchema,
          external_id: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNativeTriggersServiceNameSetenabledExternalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          service_name: NativeServiceNameSchema,
          external_id: Schema.String,
          enabled: Schema.Boolean,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersServiceNameList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          service_name: NativeServiceNameSchema,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          path: Schema.optionalKey(Schema.String),
          is_flow: Schema.optionalKey(Schema.Boolean),
          label: Schema.optionalKey(Schema.String),
          include_draft_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NativeTriggerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersServiceNameExistsExternalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          service_name: NativeServiceNameSchema,
          external_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNativeTriggersServiceNameSync: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, service_name: NativeServiceNameSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersNextcloudEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          connection_path: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NextCloudEventTypeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersGoogleCalendars: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          connection_path: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GoogleCalendarEntrySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersGoogleDriveFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          connection_path: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          parent_id: Schema.optionalKey(Schema.String),
          page_token: Schema.optionalKey(Schema.String),
          shared_with_me: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleDriveFilesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersGoogleDriveSharedDrives: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          connection_path: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SharedDriveEntrySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersGithubRepos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          connection_path: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GithubRepoEntrySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceMqttTriggersCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          mqtt_resource_path: Schema.String.annotate({
            description: 'Path to the MQTT resource containing broker connection configuration',
          }),
          subscribe_topics: Schema.Array(MqttSubscribeTopicSchema).annotate({
            description: 'Array of MQTT topics to subscribe to, each with topic name and QoS level',
          }),
          client_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'MQTT client ID for this connection',
            }),
          ),
          v3_config: Schema.optionalKey(
            Schema.NullOr(MqttV3ConfigSchema).annotate({
              description: 'MQTT v3 specific configuration (clean_session)',
            }),
          ),
          v5_config: Schema.optionalKey(
            Schema.NullOr(MqttV5ConfigSchema).annotate({
              description:
                'MQTT v5 specific configuration (clean_start, topic_alias_maximum, session_expiry_interval)',
            }),
          ),
          client_version: Schema.optionalKey(
            Schema.NullOr(MqttClientVersionSchema).annotate({
              description: "MQTT protocol version ('v3' or 'v5')",
            }),
          ),
          path: Schema.String.annotate({
            description:
              'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
          }),
          script_path: Schema.String.annotate({
            description: 'Path to the script or flow to execute when a message is received',
          }),
          is_flow: Schema.Boolean.annotate({
            description: 'True if script_path points to a flow, false if it points to a script',
          }),
          mode: Schema.optionalKey(TriggerModeSchema),
          error_handler_path: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
            }),
          ),
          error_handler_args: Schema.optionalKey(
            ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler' }),
          ),
          retry: Schema.optionalKey(
            RetrySchema.annotate({ description: 'Retry configuration for failed executions' }),
          ),
          permissioned_as: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            }),
          ),
          preserve_permissioned_as: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            }),
          ),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceMqttTriggersUpdatePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            workspace: Schema.String,
            path: Schema.String,
            mqtt_resource_path: Schema.String.annotate({
              description: 'Path to the MQTT resource containing broker connection configuration',
            }),
            subscribe_topics: Schema.Array(MqttSubscribeTopicSchema).annotate({
              description:
                'Array of MQTT topics to subscribe to, each with topic name and QoS level',
            }),
            client_id: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'MQTT client ID for this connection',
              }),
            ),
            v3_config: Schema.optionalKey(
              Schema.NullOr(MqttV3ConfigSchema).annotate({
                description: 'MQTT v3 specific configuration (clean_session)',
              }),
            ),
            v5_config: Schema.optionalKey(
              Schema.NullOr(MqttV5ConfigSchema).annotate({
                description:
                  'MQTT v5 specific configuration (clean_start, topic_alias_maximum, session_expiry_interval)',
              }),
            ),
            client_version: Schema.optionalKey(
              Schema.NullOr(MqttClientVersionSchema).annotate({
                description: "MQTT protocol version ('v3' or 'v5')",
              }),
            ),
            script_path: Schema.String.annotate({
              description: 'Path to the script or flow to execute when a message is received',
            }),
            is_flow: Schema.Boolean.annotate({
              description: 'True if script_path points to a flow, false if it points to a script',
            }),
            mode: Schema.optionalKey(TriggerModeSchema),
            error_handler_path: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
              }),
            ),
            error_handler_args: Schema.optionalKey(
              ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler' }),
            ),
            retry: Schema.optionalKey(
              RetrySchema.annotate({ description: 'Retry configuration for failed executions' }),
            ),
            permissioned_as: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
              }),
            ),
            preserve_permissioned_as: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
              }),
            ),
            labels: Schema.optionalKey(Schema.Array(Schema.String)),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['enabled'].every((key) => key in input))),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceMqttTriggersDeletePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceMqttTriggersGetPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          get_draft: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = MqttTriggerSchema
          const M1 = UserDraftOverlaySchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceMqttTriggersList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          path: Schema.optionalKey(Schema.String),
          is_flow: Schema.optionalKey(Schema.Boolean),
          path_start: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          include_draft_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MqttTriggerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceMqttTriggersExistsPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceMqttTriggersSetmodePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          mode: TriggerModeSchema,
          force: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceMqttTriggersTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, connection: Schema.Struct({}) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAmqpTriggersCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          amqp_resource_path: Schema.String.annotate({
            description: 'Path to the AMQP resource containing broker connection configuration',
          }),
          queue_name: Schema.String.annotate({
            description: 'Name of the queue to consume messages from',
          }),
          exchange: Schema.optionalKey(
            Schema.NullOr(AmqpExchangeSchema).annotate({
              description: 'Optional exchange binding for the consumed queue',
            }),
          ),
          options: Schema.optionalKey(
            Schema.NullOr(AmqpOptionsSchema).annotate({
              description: 'Optional consumer options (queue declaration, prefetch)',
            }),
          ),
          path: Schema.String.annotate({
            description:
              'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`.',
          }),
          script_path: Schema.String.annotate({
            description: 'Path to the script or flow to execute when a message is received',
          }),
          is_flow: Schema.Boolean.annotate({
            description: 'True if script_path points to a flow, false if it points to a script',
          }),
          mode: Schema.optionalKey(TriggerModeSchema),
          error_handler_path: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
            }),
          ),
          error_handler_args: Schema.optionalKey(
            ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler' }),
          ),
          retry: Schema.optionalKey(
            RetrySchema.annotate({ description: 'Retry configuration for failed executions' }),
          ),
          permissioned_as: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            }),
          ),
          preserve_permissioned_as: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            }),
          ),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAmqpTriggersUpdatePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          amqp_resource_path: Schema.String.annotate({
            description: 'Path to the AMQP resource containing broker connection configuration',
          }),
          queue_name: Schema.String.annotate({
            description: 'Name of the queue to consume messages from',
          }),
          exchange: Schema.optionalKey(
            Schema.NullOr(AmqpExchangeSchema).annotate({
              description: 'Optional exchange binding for the consumed queue',
            }),
          ),
          options: Schema.optionalKey(
            Schema.NullOr(AmqpOptionsSchema).annotate({
              description: 'Optional consumer options (queue declaration, prefetch)',
            }),
          ),
          script_path: Schema.String.annotate({
            description: 'Path to the script or flow to execute when a message is received',
          }),
          is_flow: Schema.Boolean.annotate({
            description: 'True if script_path points to a flow, false if it points to a script',
          }),
          mode: Schema.optionalKey(TriggerModeSchema),
          error_handler_path: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
            }),
          ),
          error_handler_args: Schema.optionalKey(
            ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler' }),
          ),
          retry: Schema.optionalKey(
            RetrySchema.annotate({ description: 'Retry configuration for failed executions' }),
          ),
          permissioned_as: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            }),
          ),
          preserve_permissioned_as: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            }),
          ),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceAmqpTriggersDeletePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAmqpTriggersGetPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          get_draft: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = AmqpTriggerSchema
          const M1 = UserDraftOverlaySchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAmqpTriggersList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          path: Schema.optionalKey(Schema.String),
          is_flow: Schema.optionalKey(Schema.Boolean),
          path_start: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          include_draft_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AmqpTriggerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAmqpTriggersExistsPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAmqpTriggersSetmodePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          mode: TriggerModeSchema,
          force: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAmqpTriggersTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          amqp_resource_path: Schema.String.annotate({
            description: 'Path to the AMQP resource containing broker connection configuration',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGcpTriggersCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          gcp_resource_path: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Path to the GCP resource containing service account credentials for authentication. Omit to authenticate with the instance's application default credentials, which only workspace admins may select.",
            }),
          ),
          project_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'GCP project the client operates in. Defaults to the project of the credentials. Topics and subscriptions given as fully qualified names are reached whatever it is.',
            }),
          ),
          subscription_mode: SubscriptionModeSchema,
          topic_id: Schema.String.annotate({
            description:
              'Google Cloud Pub/Sub topic ID to subscribe to. Accepts a bare ID or a fully qualified name (projects/<project>/topics/<id>).',
          }),
          subscription_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Google Cloud Pub/Sub subscription ID. Accepts a bare ID or a fully qualified name (projects/<project>/subscriptions/<id>).',
            }),
          ),
          base_endpoint: Schema.optionalKey(
            Schema.String.annotate({ description: 'Base URL for push delivery endpoint.' }),
          ),
          delivery_type: Schema.optionalKey(DeliveryTypeSchema),
          delivery_config: Schema.optionalKey(Schema.NullOr(PushConfigSchema)),
          path: Schema.String.annotate({
            description:
              'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
          }),
          script_path: Schema.String.annotate({
            description: 'Path to the script or flow to execute when a message is received.',
          }),
          is_flow: Schema.Boolean.annotate({
            description: 'True if script_path points to a flow, false if it points to a script.',
          }),
          mode: Schema.optionalKey(TriggerModeSchema),
          auto_acknowledge_msg: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, automatically acknowledge messages after processing.',
            }),
          ),
          ack_deadline: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(10),
              Schema.isLessThanOrEqualTo(600),
            ).annotate({
              description:
                "Time in seconds within which the message must be acknowledged. If not provided, defaults to the subscription's acknowledgment deadline (600 seconds).",
            }),
          ),
          error_handler_path: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Path to a script or flow to run when the triggered job fails.',
            }),
          ),
          error_handler_args: Schema.optionalKey(
            ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler.' }),
          ),
          retry: Schema.optionalKey(
            RetrySchema.annotate({ description: 'Retry configuration for failed executions.' }),
          ),
          permissioned_as: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            }),
          ),
          preserve_permissioned_as: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            }),
          ),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGcpTriggersUpdatePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          gcp_resource_path: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Path to the GCP resource containing service account credentials for authentication. Omit to authenticate with the instance's application default credentials, which only workspace admins may select.",
            }),
          ),
          project_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'GCP project the client operates in. Defaults to the project of the credentials. Topics and subscriptions given as fully qualified names are reached whatever it is.',
            }),
          ),
          subscription_mode: SubscriptionModeSchema,
          topic_id: Schema.String.annotate({
            description:
              'Google Cloud Pub/Sub topic ID to subscribe to. Accepts a bare ID or a fully qualified name (projects/<project>/topics/<id>).',
          }),
          subscription_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Google Cloud Pub/Sub subscription ID. Accepts a bare ID or a fully qualified name (projects/<project>/subscriptions/<id>).',
            }),
          ),
          base_endpoint: Schema.optionalKey(
            Schema.String.annotate({ description: 'Base URL for push delivery endpoint.' }),
          ),
          delivery_type: Schema.optionalKey(DeliveryTypeSchema),
          delivery_config: Schema.optionalKey(Schema.NullOr(PushConfigSchema)),
          script_path: Schema.String.annotate({
            description: 'Path to the script or flow to execute when a message is received.',
          }),
          is_flow: Schema.Boolean.annotate({
            description: 'True if script_path points to a flow, false if it points to a script.',
          }),
          mode: Schema.optionalKey(TriggerModeSchema),
          auto_acknowledge_msg: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, automatically acknowledge messages after processing.',
            }),
          ),
          ack_deadline: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(10),
              Schema.isLessThanOrEqualTo(600),
            ).annotate({
              description:
                "Time in seconds within which the message must be acknowledged. If not provided, defaults to the subscription's acknowledgment deadline (600 seconds).",
            }),
          ),
          error_handler_path: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Path to a script or flow to run when the triggered job fails.',
            }),
          ),
          error_handler_args: Schema.optionalKey(
            ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler.' }),
          ),
          retry: Schema.optionalKey(
            RetrySchema.annotate({ description: 'Retry configuration for failed executions.' }),
          ),
          permissioned_as: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            }),
          ),
          preserve_permissioned_as: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            }),
          ),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceGcpTriggersDeletePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGcpTriggersGetPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          get_draft: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = GcpTriggerSchema
          const M1 = UserDraftOverlaySchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGcpTriggersList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          path: Schema.optionalKey(Schema.String),
          is_flow: Schema.optionalKey(Schema.Boolean),
          path_start: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          include_draft_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GcpTriggerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGcpTriggersExistsPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGcpTriggersSetmodePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          mode: TriggerModeSchema,
          force: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGcpTriggersTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, connection: Schema.Struct({}) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceGcpTriggersSubscriptionsDeletePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          subscription_id: Schema.String,
          project_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceGcpTriggersSubscriptionsDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          subscription_id: Schema.String,
          project_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGcpTriggersTopicsListPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          project_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGcpTriggersTopicsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, project_id: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGcpTriggersSubscriptionsListPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          topic_id: Schema.String,
          project_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGcpTriggersSubscriptionsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          topic_id: Schema.String,
          project_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAzureTriggersCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          azure_resource_path: Schema.String,
          azure_mode: AzureModeSchema,
          scope_resource_id: Schema.String,
          topic_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          subscription_name: Schema.String,
          base_endpoint: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Base URL for push delivery endpoints (push modes only).',
            }),
          ),
          event_type_filters: Schema.optionalKey(Schema.Array(Schema.String)),
          path: Schema.String.annotate({
            description:
              'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
          }),
          script_path: Schema.String,
          is_flow: Schema.Boolean,
          mode: Schema.optionalKey(TriggerModeSchema),
          error_handler_path: Schema.optionalKey(Schema.String),
          error_handler_args: Schema.optionalKey(ScriptArgsSchema),
          retry: Schema.optionalKey(RetrySchema),
          permissioned_as: Schema.optionalKey(Schema.String),
          preserve_permissioned_as: Schema.optionalKey(Schema.Boolean),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAzureTriggersUpdatePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          azure_resource_path: Schema.String,
          azure_mode: AzureModeSchema,
          scope_resource_id: Schema.String,
          topic_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          subscription_name: Schema.String,
          base_endpoint: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Base URL for push delivery endpoints (push modes only).',
            }),
          ),
          event_type_filters: Schema.optionalKey(Schema.Array(Schema.String)),
          script_path: Schema.String,
          is_flow: Schema.Boolean,
          mode: Schema.optionalKey(TriggerModeSchema),
          error_handler_path: Schema.optionalKey(Schema.String),
          error_handler_args: Schema.optionalKey(ScriptArgsSchema),
          retry: Schema.optionalKey(RetrySchema),
          permissioned_as: Schema.optionalKey(Schema.String),
          preserve_permissioned_as: Schema.optionalKey(Schema.Boolean),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceAzureTriggersDeletePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAzureTriggersGetPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          get_draft: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = AzureTriggerSchema
          const M1 = UserDraftOverlaySchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAzureTriggersList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          path: Schema.optionalKey(Schema.String),
          is_flow: Schema.optionalKey(Schema.Boolean),
          path_start: Schema.optionalKey(Schema.String),
          include_draft_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AzureTriggerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAzureTriggersExistsPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAzureTriggersSetmodePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          mode: TriggerModeSchema,
          force: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAzureTriggersTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, azure_resource_path: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAzureTriggersNamespacesTopicsListPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          scope_resource_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAzureTriggersNamespacesSubscriptionsListPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          scope_resource_id: Schema.String,
          topic_name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceAzureTriggersSubscriptionsDeletePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          azure_mode: AzureModeSchema,
          scope_resource_id: Schema.String,
          topic_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          subscription_name: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAzureTriggersNamespacesListPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AzureArmResourceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAzureTriggersBasicTopicsListPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AzureArmResourceSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersPostgresVersionPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersIsValidPostgresConfigurationPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspacePostgresTriggersCreateTemplateScript: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          postgres_resource_path: Schema.String,
          relations: Schema.Array(RelationsSchema),
          language: LanguageSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersGetTemplateScriptId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, id: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersSlotListPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SlotListSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspacePostgresTriggersSlotCreatePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspacePostgresTriggersSlotDeletePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersPublicationListPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersPublicationGetPublicationPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          publication: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicationDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspacePostgresTriggersPublicationCreatePublicationPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          publication: Schema.String,
          table_to_track: Schema.optionalKey(Schema.Array(RelationsSchema)),
          transaction_to_track: Schema.Array(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspacePostgresTriggersPublicationUpdatePublicationPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          publication: Schema.String,
          table_to_track: Schema.optionalKey(Schema.Array(RelationsSchema)),
          transaction_to_track: Schema.Array(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspacePostgresTriggersPublicationDeletePublicationPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          publication: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspacePostgresTriggersCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            workspace: Schema.String,
            replication_slot_name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Name of the PostgreSQL logical replication slot to use',
              }),
            ),
            publication_name: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Name of the PostgreSQL publication to subscribe to for change data capture',
              }),
            ),
            path: Schema.String.annotate({
              description:
                'The unique Windmill path for this trigger. Must be of the form `u/<user>/<path>` or `f/<folder>/<path>`. This is the trigger object path, not the HTTP route path.',
            }),
            script_path: Schema.String.annotate({
              description:
                'Path to the script or flow to execute when database changes are detected',
            }),
            is_flow: Schema.Boolean.annotate({
              description: 'True if script_path points to a flow, false if it points to a script',
            }),
            mode: Schema.optionalKey(TriggerModeSchema),
            postgres_resource_path: Schema.String.annotate({
              description: 'Path to the PostgreSQL resource containing connection configuration',
            }),
            publication: Schema.optionalKey(
              PublicationDataSchema.annotate({
                description:
                  'Configuration for creating/managing the publication (tables, operations)',
              }),
            ),
            error_handler_path: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
              }),
            ),
            error_handler_args: Schema.optionalKey(
              ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler' }),
            ),
            retry: Schema.optionalKey(
              RetrySchema.annotate({ description: 'Retry configuration for failed executions' }),
            ),
            permissioned_as: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
              }),
            ),
            preserve_permissioned_as: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
              }),
            ),
            labels: Schema.optionalKey(Schema.Array(Schema.String)),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['enabled'].every((key) => key in input))),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspacePostgresTriggersUpdatePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            workspace: Schema.String,
            path: Schema.String,
            replication_slot_name: Schema.String.annotate({
              description: 'Name of the PostgreSQL logical replication slot to use',
            }),
            publication_name: Schema.String.annotate({
              description:
                'Name of the PostgreSQL publication to subscribe to for change data capture',
            }),
            script_path: Schema.String.annotate({
              description:
                'Path to the script or flow to execute when database changes are detected',
            }),
            is_flow: Schema.Boolean.annotate({
              description: 'True if script_path points to a flow, false if it points to a script',
            }),
            mode: Schema.optionalKey(TriggerModeSchema),
            postgres_resource_path: Schema.String.annotate({
              description: 'Path to the PostgreSQL resource containing connection configuration',
            }),
            publication: Schema.optionalKey(
              PublicationDataSchema.annotate({
                description:
                  'Configuration for creating/managing the publication (tables, operations)',
              }),
            ),
            error_handler_path: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
              }),
            ),
            error_handler_args: Schema.optionalKey(
              ScriptArgsSchema.annotate({ description: 'Arguments to pass to the error handler' }),
            ),
            retry: Schema.optionalKey(
              RetrySchema.annotate({ description: 'Retry configuration for failed executions' }),
            ),
            permissioned_as: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
              }),
            ),
            preserve_permissioned_as: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
              }),
            ),
            labels: Schema.optionalKey(Schema.Array(Schema.String)),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['enabled'].every((key) => key in input))),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspacePostgresTriggersDeletePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersGetPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          get_draft: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = PostgresTriggerSchema
          const M1 = UserDraftOverlaySchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          path: Schema.optionalKey(Schema.String),
          is_flow: Schema.optionalKey(Schema.Boolean),
          path_start: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          include_draft_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PostgresTriggerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersExistsPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspacePostgresTriggersSetmodePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          mode: TriggerModeSchema,
          force: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspacePostgresTriggersTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, database: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceEmailTriggersCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          script_path: Schema.String,
          local_part: Schema.String,
          workspaced_local_part: Schema.optionalKey(Schema.Boolean),
          is_flow: Schema.Boolean,
          error_handler_path: Schema.optionalKey(Schema.String),
          error_handler_args: Schema.optionalKey(ScriptArgsSchema),
          retry: Schema.optionalKey(RetrySchema),
          mode: Schema.optionalKey(TriggerModeSchema),
          permissioned_as: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            }),
          ),
          preserve_permissioned_as: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            }),
          ),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceEmailTriggersUpdatePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          script_path: Schema.String,
          local_part: Schema.optionalKey(Schema.String),
          workspaced_local_part: Schema.optionalKey(Schema.Boolean),
          is_flow: Schema.Boolean,
          error_handler_path: Schema.optionalKey(Schema.String),
          error_handler_args: Schema.optionalKey(ScriptArgsSchema),
          retry: Schema.optionalKey(RetrySchema),
          permissioned_as: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user or group this trigger runs as. Used during deployment to preserve the original trigger owner.',
            }),
          ),
          preserve_permissioned_as: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "When true and the caller is a member of the 'wm_deployers' group, preserves the original permissioned_as value instead of overwriting it.",
            }),
          ),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceEmailTriggersDeletePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceEmailTriggersGetPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          get_draft: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = EmailTriggerSchema
          const M1 = UserDraftOverlaySchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceEmailTriggersList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          path: Schema.optionalKey(Schema.String),
          is_flow: Schema.optionalKey(Schema.Boolean),
          path_start: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          include_draft_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EmailTriggerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceEmailTriggersExistsPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceEmailTriggersLocalPartExists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          local_part: Schema.String,
          workspaced_local_part: Schema.optionalKey(Schema.Boolean),
          trigger_path: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceEmailTriggersSetmodePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          mode: TriggerModeSchema,
          force: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Bypass the parent-state conflict warning when enabling a trigger in a fork whose parent has the same path enabled.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGroupsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(GroupSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGroupsListnames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          only_member_of: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGroupsCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          name: Schema.String,
          summary: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGroupsUpdateName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          name: Schema.String,
          summary: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceGroupsDeleteName: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, name: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGroupsGetName: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, name: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(GroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGroupsAdduserName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          name: Schema.String,
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGroupsRemoveuserName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          name: Schema.String,
          username: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGroupsHistoryGetName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          name: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            changed_by: Schema.optionalKey(Schema.String),
            changed_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            change_type: Schema.optionalKey(Schema.String),
            member_affected: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceTriggersHistoryList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          trigger_kind: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TriggerHistoryEntrySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFoldersList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FolderSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFoldersListnames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          only_member_of: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFoldersCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          name: Schema.String,
          display_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Defaults to the name.' }),
          ),
          summary: Schema.optionalKey(Schema.String),
          owners: Schema.optionalKey(Schema.Array(Schema.String)),
          extra_perms: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean)),
          default_permissioned_as: Schema.optionalKey(FolderDefaultPermissionedAsSchema),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFoldersUpdateName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          name: Schema.String,
          summary: Schema.optionalKey(Schema.String),
          display_name: Schema.optionalKey(Schema.String),
          owners: Schema.optionalKey(Schema.Array(Schema.String)),
          extra_perms: Schema.optionalKey(Schema.Record(Schema.String, Schema.Boolean)),
          default_permissioned_as: Schema.optionalKey(FolderDefaultPermissionedAsSchema),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceFoldersDeleteName: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, name: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFoldersGetName: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, name: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(FolderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFoldersExistsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, name: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Boolean))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFoldersGetusageName: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, name: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scripts: Schema.Number,
          flows: Schema.Number,
          apps: Schema.Number,
          resources: Schema.Number.annotate({ description: 'resources other than AI agents' }),
          agents: Schema.Number.annotate({
            description: 'saved AI agents (resources of type `ai_agent`)',
          }),
          variables: Schema.Number,
          schedules: Schema.Number,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFoldersAddownerName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, name: Schema.String, owner: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFoldersRemoveownerName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          name: Schema.String,
          owner: Schema.String,
          write: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFoldersHistoryGetName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          name: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            changed_by: Schema.optionalKey(Schema.String),
            changed_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            change_type: Schema.optionalKey(Schema.String),
            affected: Schema.optionalKey(Schema.NullOr(Schema.String)),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAccessGet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, principal: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PrincipalAccessSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAclsGetKindPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          kind: Schema.Literals([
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
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Boolean)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAclsAddKindPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          kind: Schema.Literals([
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
          owner: Schema.String,
          write: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAclsRemoveKindPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          kind: Schema.Literals([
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
          owner: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceCaptureSetConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          trigger_kind: CaptureTriggerKindSchema,
          path: Schema.String,
          is_flow: Schema.Boolean,
          trigger_config: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceCapturePingConfigTriggerKindRunnableKindPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          trigger_kind: CaptureTriggerKindSchema,
          runnable_kind: Schema.Literals(['script', 'flow']),
          path: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceCaptureGetConfigsRunnableKindPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          runnable_kind: Schema.Literals(['script', 'flow']),
          path: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CaptureConfigSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceCaptureListRunnableKindPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          runnable_kind: Schema.Literals(['script', 'flow']),
          path: Schema.String,
          trigger_kind: Schema.optionalKey(CaptureTriggerKindSchema),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CaptureSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceCaptureMoveRunnableKindPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          runnable_kind: Schema.Literals(['script', 'flow']),
          path: Schema.String,
          new_path: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceCaptureId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaptureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceCaptureId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFavoritesStar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.optionalKey(Schema.String),
          favorite_kind: Schema.optionalKey(
            Schema.Literals(['flow', 'app', 'script', 'raw_app', 'asset', 'agent']),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFavoritesUnstar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.optionalKey(Schema.String),
          favorite_kind: Schema.optionalKey(
            Schema.Literals(['flow', 'app', 'script', 'raw_app', 'asset', 'agent']),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceInputsHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          runnable_id: Schema.optionalKey(Schema.String),
          runnable_type: Schema.optionalKey(RunnableTypeSchema),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          args: Schema.optionalKey(Schema.String),
          include_preview: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(InputSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceInputsJobOrInputIdArgs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          jobOrInputId: Schema.String,
          input: Schema.optionalKey(Schema.Boolean),
          allow_large: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceInputsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          runnable_id: Schema.optionalKey(Schema.String),
          runnable_type: Schema.optionalKey(RunnableTypeSchema),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(InputSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceInputsCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            workspace: Schema.String,
            runnable_id: Schema.optionalKey(Schema.String),
            runnable_type: Schema.optionalKey(RunnableTypeSchema),
            name: Schema.String,
            args: Schema.Struct({}),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(Schema.makeFilter((input) => ['created_by'].every((key) => key in input))),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceInputsUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.String,
          name: Schema.String,
          is_public: Schema.Boolean,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceInputsDeleteInput: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, input: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobHelpersDuckdbConnectionSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          s3_resource: Schema.optionalKey(S3ResourceSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ connection_settings_str: Schema.optionalKey(Schema.String) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobHelpersV2DuckdbConnectionSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          s3_resource_path: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connection_settings_str: Schema.String,
          azure_container_path: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobHelpersPolarsConnectionSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          s3_resource: Schema.optionalKey(S3ResourceSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpoint_url: Schema.String,
          key: Schema.optionalKey(Schema.String),
          secret: Schema.optionalKey(Schema.String),
          use_ssl: Schema.Boolean,
          cache_regions: Schema.Boolean,
          client_kwargs: PolarsClientKwargsSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobHelpersV2PolarsConnectionSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          s3_resource_path: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          s3fs_args: Schema.Struct({
            endpoint_url: Schema.String,
            key: Schema.optionalKey(Schema.String),
            secret: Schema.optionalKey(Schema.String),
            use_ssl: Schema.Boolean,
            cache_regions: Schema.Boolean,
            client_kwargs: PolarsClientKwargsSchema,
          }),
          storage_options: Schema.Struct({
            aws_endpoint_url: Schema.String,
            aws_access_key_id: Schema.optionalKey(Schema.String),
            aws_secret_access_key: Schema.optionalKey(Schema.String),
            aws_region: Schema.String,
            aws_allow_http: Schema.String,
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobHelpersV2S3ResourceInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          s3_resource_path: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(S3ResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersV2S3ProxyBucket: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, storage: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ bucket: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersTestConnection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          storage: Schema.optionalKey(Schema.String),
          s3_resource_path: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersStorageUsage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, refresh: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          total_bytes: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          quota_bytes: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'only present on Community Edition, where workspace storage is capped',
              }),
          ),
          storages: Schema.Array(
            Schema.Struct({
              storage: Schema.String,
              bytes: Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              computed_at: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersListStoredFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          max_keys: Schema.Number.check(Schema.isInt()),
          marker: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          storage: Schema.optionalKey(Schema.String),
          s3_resource_path: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_marker: Schema.optionalKey(Schema.String),
          windmill_large_files: Schema.Array(WindmillLargeFileSchema),
          restricted_access: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersListStoredFilesPaged: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          prefix: Schema.optionalKey(Schema.String),
          max_keys: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          page_token: Schema.optionalKey(Schema.String),
          storage: Schema.optionalKey(Schema.String),
          s3_resource_path: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folders: Schema.Array(StorageFolderSchema),
          files: Schema.Array(StorageFileSchema),
          next_page_token: Schema.optionalKey(
            Schema.String.annotate({ description: 'When set, more entries remain at this level' }),
          ),
          restricted_access: Schema.Boolean,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersLoadFileMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          file_key: Schema.String,
          storage: Schema.optionalKey(Schema.String),
          s3_resource_path: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WindmillFileMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersLoadFilePreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          file_key: Schema.String,
          file_size_in_bytes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          file_mime_type: Schema.optionalKey(Schema.String),
          csv_separator: Schema.optionalKey(Schema.String),
          csv_has_header: Schema.optionalKey(Schema.Boolean),
          read_bytes_from: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          read_bytes_length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          storage: Schema.optionalKey(Schema.String),
          s3_resource_path: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WindmillFilePreviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersListGitRepoFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          max_keys: Schema.Number.check(Schema.isInt()),
          marker: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Must follow format gitrepos/{workspace_id}/{resource_path}/...',
            }),
          ),
          storage: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          next_marker: Schema.optionalKey(Schema.String),
          windmill_large_files: Schema.Array(WindmillLargeFileSchema),
          restricted_access: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersLoadGitRepoFilePreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          file_key: Schema.String.annotate({
            description: 'Must follow format gitrepos/{workspace_id}/{resource_path}/...',
          }),
          file_size_in_bytes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          file_mime_type: Schema.optionalKey(Schema.String),
          csv_separator: Schema.optionalKey(Schema.String),
          csv_has_header: Schema.optionalKey(Schema.Boolean),
          read_bytes_from: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          read_bytes_length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          storage: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WindmillFilePreviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersLoadGitRepoFileMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          file_key: Schema.String.annotate({
            description: 'Must follow format gitrepos/{workspace_id}/{resource_path}/...',
          }),
          storage: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WindmillFileMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersCheckS3FolderExists: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          file_key: Schema.String,
          marker_file: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          exists: Schema.Boolean.annotate({ description: 'Whether the path exists' }),
          is_folder: Schema.Boolean.annotate({
            description: 'Whether the path is a folder (true) or file (false)',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersLoadParquetPreviewPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          offset: Schema.optionalKey(Schema.Number),
          limit: Schema.optionalKey(Schema.Number),
          sort_col: Schema.optionalKey(Schema.String),
          sort_desc: Schema.optionalKey(Schema.Boolean),
          search_col: Schema.optionalKey(Schema.String),
          search_term: Schema.optionalKey(Schema.String),
          storage: Schema.optionalKey(Schema.String),
          s3_resource_path: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersLoadTableCountPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          search_col: Schema.optionalKey(Schema.String),
          search_term: Schema.optionalKey(Schema.String),
          storage: Schema.optionalKey(Schema.String),
          s3_resource_path: Schema.optionalKey(Schema.String),
          csv_separator: Schema.optionalKey(Schema.String),
          csv_has_header: Schema.optionalKey(Schema.Boolean),
          filters: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ count: Schema.optionalKey(Schema.Number) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersLoadCsvPreviewPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          offset: Schema.optionalKey(Schema.Number),
          limit: Schema.optionalKey(Schema.Number),
          sort_col: Schema.optionalKey(Schema.String),
          sort_desc: Schema.optionalKey(Schema.Boolean),
          search_col: Schema.optionalKey(Schema.String),
          search_term: Schema.optionalKey(Schema.String),
          storage: Schema.optionalKey(Schema.String),
          s3_resource_path: Schema.optionalKey(Schema.String),
          csv_separator: Schema.optionalKey(Schema.String),
          csv_has_header: Schema.optionalKey(Schema.Boolean),
          filters: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceJobHelpersDeleteS3File: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          file_key: Schema.String,
          storage: Schema.optionalKey(Schema.String),
          s3_resource_path: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersMoveS3File: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          src_file_key: Schema.String,
          dest_file_key: Schema.String,
          storage: Schema.optionalKey(Schema.String),
          s3_resource_path: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobHelpersUploadS3File: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          file_key: Schema.optionalKey(Schema.String),
          file_extension: Schema.optionalKey(Schema.String),
          s3_resource_path: Schema.optionalKey(Schema.String),
          resource_type: Schema.optionalKey(Schema.String),
          storage: Schema.optionalKey(Schema.String),
          content_type: Schema.optionalKey(Schema.String),
          content_disposition: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobHelpersUploadGitRepoFileToInstanceStorage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          file_key: Schema.optionalKey(Schema.String),
          file_extension: Schema.optionalKey(Schema.String),
          s3_resource_path: Schema.optionalKey(Schema.String),
          resource_type: Schema.optionalKey(Schema.String),
          storage: Schema.optionalKey(Schema.String),
          content_type: Schema.optionalKey(Schema.String),
          content_disposition: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersDownloadS3File: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          file_key: Schema.String,
          s3_resource_path: Schema.optionalKey(Schema.String),
          resource_type: Schema.optionalKey(Schema.String),
          storage: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersDownloadS3ParquetFileAsCsv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          file_key: Schema.String,
          s3_resource_path: Schema.optionalKey(Schema.String),
          resource_type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobMetricsGetId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          timeseries_max_datapoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          from_timestamp: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          to_timestamp: Schema.optionalKey(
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
          metrics_metadata: Schema.optionalKey(Schema.Array(MetricMetadataSchema)),
          scalar_metrics: Schema.optionalKey(Schema.Array(ScalarMetricSchema)),
          timeseries_metrics: Schema.optionalKey(Schema.Array(TimeseriesMetricSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobMetricsSetProgressId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          percent: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          flow_job_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobMetricsGetProgressId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceConcurrencyGroupsListJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          concurrency_key: Schema.optionalKey(Schema.String),
          row_limit: Schema.optionalKey(Schema.Number),
          workspace: Schema.String,
          created_by: Schema.optionalKey(Schema.String),
          label: Schema.optionalKey(Schema.String),
          parent_job: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          script_path_exact: Schema.optionalKey(Schema.String),
          script_path_start: Schema.optionalKey(Schema.String),
          schedule_path: Schema.optionalKey(Schema.String),
          script_hash: Schema.optionalKey(Schema.String),
          started_before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          started_after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          running: Schema.optionalKey(Schema.Boolean),
          scheduled_for_before_now: Schema.optionalKey(Schema.Boolean),
          completed_before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          completed_after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_before_queue: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_after_queue: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          job_kinds: Schema.optionalKey(Schema.String),
          args: Schema.optionalKey(Schema.String),
          tag: Schema.optionalKey(Schema.String),
          result: Schema.optionalKey(Schema.String),
          allow_wildcards: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          trigger_kind: Schema.optionalKey(Schema.String),
          is_skipped: Schema.optionalKey(Schema.Boolean),
          resolved: Schema.optionalKey(Schema.Boolean),
          is_flow_step: Schema.optionalKey(Schema.Boolean),
          has_null_parent: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          status: Schema.optionalKey(
            Schema.Literals(['success', 'failure', 'canceled', 'skipped']),
          ),
          all_workspaces: Schema.optionalKey(Schema.Boolean),
          is_not_schedule: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExtendedJobsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(50))),
          cursor_created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          cursor_id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          asset_path: Schema.optionalKey(Schema.String),
          usage_path: Schema.optionalKey(Schema.String),
          asset_kinds: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
          columns: Schema.optionalKey(Schema.String),
          broad_filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assets: Schema.Array(
            Schema.Struct({
              path: Schema.String,
              kind: AssetKindSchema,
              usages: Schema.Array(
                Schema.Struct({
                  path: Schema.String,
                  kind: AssetUsageKindSchema,
                  access_type: Schema.optionalKey(AssetUsageAccessTypeSchema),
                  columns: Schema.optionalKey(
                    Schema.Record(Schema.String, AssetUsageAccessTypeSchema).annotate({
                      description: 'The columns used (for tables)',
                    }),
                  ),
                  created_at: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'When the asset was detected' }),
                  ),
                  metadata: Schema.optionalKey(
                    Schema.Struct({
                      runnable_path: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            "The path of the script/flow that was run (only present when kind is 'job')",
                        }),
                      ),
                      job_kind: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            "The kind of job (script, flow, preview, etc.) (only present when kind is 'job')",
                        }),
                      ),
                    }),
                  ),
                }),
              ),
              metadata: Schema.optionalKey(
                Schema.Struct({
                  resource_type: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The type of the resource (only present when kind is 'resource')",
                    }),
                  ),
                }),
              ),
            }),
          ),
          next_cursor: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                created_at: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Timestamp to use for next page' }),
                ),
                id: Schema.optionalKey(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    )
                    .annotate({ description: 'ID to use for next page' }),
                ),
              }),
            ).annotate({ description: 'Cursor for the next page (null if no more pages)' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAssetsListByUsages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          usages: Schema.Array(Schema.Struct({ path: Schema.String, kind: AssetUsageKindSchema })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Array(
            Schema.Struct({
              path: Schema.String,
              kind: AssetKindSchema,
              access_type: Schema.optionalKey(AssetUsageAccessTypeSchema),
            }),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsListFavorites: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({ path: Schema.String.annotate({ description: 'The asset path' }) }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsGraph: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          asset_kinds: Schema.optionalKey(Schema.String),
          folder: Schema.optionalKey(Schema.String),
          dbt_script_hash: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetGraphSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsColumnLineage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          asset_path: Schema.Array(Schema.String).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(1000),
          ),
          dbt_script_hash: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DbtColumnLineageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsMacros: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            name: Schema.String,
            params: Schema.String.annotate({ description: 'verbatim parameter list' }),
            body: Schema.String.annotate({ description: 'verbatim body after AS [TABLE]' }),
            is_table: Schema.Boolean,
            provider_path: Schema.String.annotate({
              description: 'path of the `// macros` library script',
            }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsPipelines: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            folder: Schema.String.annotate({
              description: 'The folder name (without the `f/` prefix)',
            }),
            script_count: Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ description: 'Number of pipeline-member scripts in the folder' }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsPartitions: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MaterializedPartitionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsDbtResumableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.NullOr(Schema.String.check(Schema.isUUID()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsDbtResumableScriptPPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.NullOr(Schema.String.check(Schema.isUUID()))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsDbtGraphId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          asset_kinds: Schema.optionalKey(Schema.String),
          folder: Schema.optionalKey(Schema.String),
          dbt_script_hash: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetGraphSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsDbtColumnLineageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.String.check(Schema.isUUID()),
          asset_path: Schema.Array(Schema.String).check(
            Schema.isMinLength(1),
            Schema.isMaxLength(1000),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DbtColumnLineageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRunProgressId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AssetProgressSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRunAssetsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workspace: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          truncated: Schema.Boolean.annotate({
            description: 'whether the run touched more assets than are listed',
          }),
          assets: Schema.Array(
            Schema.Struct({
              path: Schema.String,
              kind: AssetKindSchema,
              access_type: Schema.optionalKey(AssetUsageAccessTypeSchema),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsPartitionsInRange: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          path: Schema.String,
          from: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          to: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PartitionsInRangeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsAssetSchemas: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, path: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AssetSchemaVersionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceVolumesList: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(VolumeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceVolumesStorage: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.NullOr(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceVolumesCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, name: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceVolumesDeleteName: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, name: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubPublishDraft: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          folder: Schema.String,
          slug: HubProjectSlugSchema,
          name: Schema.String,
          summary: Schema.String,
          readme: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubScripts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          folder: Schema.String,
          summary: Schema.String,
          app: Schema.String,
          description: Schema.optionalKey(Schema.String),
          kind: Schema.optionalKey(Schema.String),
          content: Schema.String,
          language: Schema.String,
          schema: Schema.optionalKey(Schema.Struct({})),
          lockfile: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
          source_path: Schema.optionalKey(Schema.String),
          project_slug: HubProjectSlugSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubFlows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          folder: Schema.String,
          flow: PublishFlowInnerSchema,
          apps: Schema.Array(Schema.String),
          path: Schema.optionalKey(Schema.String),
          source_path: Schema.optionalKey(Schema.String),
          project_slug: HubProjectSlugSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          folder: Schema.String,
          app: Schema.Struct({}),
          apps: Schema.Array(Schema.String),
          description: Schema.optionalKey(Schema.String),
          summary: Schema.String,
          path: Schema.optionalKey(Schema.String),
          source_path: Schema.optionalKey(Schema.String),
          project_slug: HubProjectSlugSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubRawApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          folder: Schema.String,
          raw: Schema.String,
          apps: Schema.Array(Schema.String),
          description: Schema.optionalKey(Schema.String),
          summary: Schema.String,
          path: Schema.optionalKey(Schema.String),
          source_path: Schema.optionalKey(Schema.String),
          project_slug: HubProjectSlugSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubRawAppsIdRecording: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          folder: Schema.String,
          recording: Schema.optionalKey(Schema.Struct({})),
          project_slug: HubProjectSlugSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubScriptsAskIdRecording: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          ask_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          folder: Schema.String,
          recording: Schema.optionalKey(Schema.Struct({})),
          project_slug: HubProjectSlugSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubFlowsFlowIdRecording: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          flow_id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          folder: Schema.String,
          recording: Schema.optionalKey(Schema.Struct({})),
          project_slug: HubProjectSlugSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubProjectsSlugPipelineRecording: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          slug: HubProjectSlugSchema,
          folder: Schema.String,
          recording: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubResourceTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          folder: Schema.String,
          name: Schema.String,
          schema: Schema.optionalKey(Schema.Struct({})),
          description: Schema.optionalKey(Schema.String),
          project_slug: HubProjectSlugSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubResources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          folder: Schema.String,
          resources: Schema.Array(PublishResourceBodySchema),
          project_slug: HubProjectSlugSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubTriggers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          folder: Schema.String,
          triggers: Schema.Array(PublishTriggerBodySchema),
          project_slug: HubProjectSlugSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubMigrations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          folder: Schema.String,
          migrations: Schema.Array(PublishMigrationBodySchema),
          project_slug: HubProjectSlugSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceHubProjectsSlugExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          slug: Schema.String.check(
            Schema.isPattern(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/),
            Schema.makeFilter((input) => [...input].length >= 3, {
              expected: 'a string of at least 3 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          folder: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubProjectsSlugLogo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          slug: HubProjectSlugSchema,
          folder: Schema.String,
          logo: Schema.NullOr(
            Schema.Struct({
              b64: Schema.String.annotate({
                description: 'base64-encoded image bytes (decoded size max 512KB)',
              }),
              mime: Schema.Literals(['image/png', 'image/svg+xml']),
            }),
          ).annotate({
            description: "the logo to set, or null to clear the project's current logo",
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubProjectsSlugSubmit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          slug: Schema.String.check(
            Schema.isPattern(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/),
            Schema.makeFilter((input) => [...input].length >= 3, {
              expected: 'a string of at least 3 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          folder: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubProjectsSlugWithdraw: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          slug: Schema.String.check(
            Schema.isPattern(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/),
            Schema.makeFilter((input) => [...input].length >= 3, {
              expected: 'a string of at least 3 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          folder: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubProjectsSlugDiscardUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workspace: Schema.String,
          slug: Schema.String.check(
            Schema.isPattern(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/),
            Schema.makeFilter((input) => [...input].length >= 3, {
              expected: 'a string of at least 3 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ),
          folder: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceHubProjects: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceHubProject: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ workspace: Schema.String, folder: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

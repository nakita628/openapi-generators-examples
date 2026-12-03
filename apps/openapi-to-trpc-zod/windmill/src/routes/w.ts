import { initTRPC, TRPCError } from '@trpc/server'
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
    .input(z.object({ workspace: z.string(), id: z.int() }))
    .output(AuditLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAuditList: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
        after: z.iso.datetime({ offset: true }).exactOptional(),
        username: z.string().exactOptional(),
        operation: z.string().exactOptional(),
        operations: z.string().exactOptional(),
        exclude_operations: z.string().exactOptional(),
        resource: z.string().exactOptional(),
        action_kind: z.enum(['Create', 'Update', 'Delete', 'Execute']).exactOptional(),
        before_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        before_id_timestamp: z.iso.datetime({ offset: true }).exactOptional(),
        all_workspaces: z.boolean().exactOptional(),
        job_id: z.uuid().exactOptional(),
      }),
    )
    .output(z.array(AuditLogSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceTrashList: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        item_kind: z.string().exactOptional(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
      }),
    )
    .output(z.array(TrashItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceTrashGetId: t.procedure
    .input(z.object({ workspace: z.string(), id: z.int() }))
    .output(TrashItemWithDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceTrashRestoreId: t.procedure
    .input(z.object({ workspace: z.string(), id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceTrashDeleteId: t.procedure
    .input(z.object({ workspace: z.string(), id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceTrashEmpty: t.procedure.input(z.object({ workspace: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWWorkspaceUsersGetUsername: t.procedure
    .input(z.object({ workspace: z.string(), username: z.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceUsersUpdateUsername: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersIsOwnerPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceUsersDeleteUsername: t.procedure
    .input(z.object({ workspace: z.string(), username: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersOffboardPreviewUsername: t.procedure
    .input(z.object({ workspace: z.string(), username: z.string() }))
    .output(OffboardPreviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceUsersOffboardUsername: t.procedure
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
    .output(OffboardResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceUsersConvertToGroupUsername: t.procedure
    .input(z.object({ workspace: z.string(), username: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetAsSuperadmin: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(WorkspaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesCreateWorkspaceForkBranch: t.procedure
    .input(
      z
        .looseObject({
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
            .meta({
              description: 'When creating a dev workspace, prevent forking the parent (prod)',
            })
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
        })
        .refine((val) => ['parent_workspace_id'].every((key) => key in val)),
    )
    .output(z.array(z.uuid()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesCreateFork: t.procedure
    .input(
      z
        .looseObject({
          workspace: z.string(),
          background: z.boolean().exactOptional(),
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
            .meta({
              description: 'When creating a dev workspace, prevent forking the parent (prod)',
            })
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
        })
        .refine((val) => ['parent_workspace_id'].every((key) => key in val)),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesForkCreationStatusCreationId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesAttachDevWorkspace: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDetachDevWorkspace: t.procedure
    .input(z.object({ workspace: z.string(), dev_workspace_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetDevWorkspace: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersWhoami: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGithubAppToken: t.procedure
    .input(z.object({ workspace: z.string(), job_token: z.string() }))
    .output(z.object({ token: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGithubAppRepoArchivePath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string(), ref: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGithubAppInstallFromWorkspace: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceGithubAppInstallationInstallationId: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        installation_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGithubAppExportInstallationId: t.procedure
    .input(z.object({ workspace: z.string(), installationId: z.int() }))
    .output(z.object({ jwt_token: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGithubAppImport: t.procedure
    .input(z.object({ workspace: z.string(), jwt_token: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGitSyncGitlabProjects: t.procedure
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
    .output(z.array(GitlabProjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGitSyncCredentialOrigin: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(
      z.object({
        origin: z.enum(['held', 'borrowed']).exactOptional(),
        provider: z.literal('gitlab').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGitSyncCredential: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGithubAppGhesInstallationCallback: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        installation_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The GitHub App installation ID from GHES' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesInviteUser: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesAddUser: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesCreateServiceAccount: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceUsersImpersonateServiceAccount: t.procedure
    .input(z.object({ workspace: z.string(), username: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceUsersExitImpersonation: t.procedure
    .input(z.object({ workspace: z.string(), token: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDeleteInvite: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        email: z.string(),
        is_admin: z.boolean(),
        operator: z.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesArchive: t.procedure
    .input(z.object({ workspace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesLeave: t.procedure
    .input(z.object({ workspace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetWorkspaceName: t.procedure
    .input(z.object({ workspace: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesChangeWorkspaceName: t.procedure
    .input(
      z
        .looseObject({ workspace: z.string(), new_name: z.string().exactOptional() })
        .refine((val) => ['username'].every((key) => key in val)),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesChangeWorkspaceId: t.procedure
    .input(
      z
        .looseObject({
          workspace: z.string(),
          new_id: z.string().exactOptional(),
          new_name: z.string().exactOptional(),
        })
        .refine((val) => ['username'].every((key) => key in val)),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesChangeWorkspaceColor: t.procedure
    .input(z.object({ workspace: z.string(), color: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersWhoisUsername: t.procedure
    .input(z.object({ workspace: z.string(), username: z.string() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesOperatorSettings: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesRoles: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(WorkspaceRolesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesRoleOverrides: t.procedure
    .input(z.object({ workspace: z.string(), body: RoleOverridesSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesCompareTargetWorkspaceId: t.procedure
    .input(z.object({ workspace: z.string(), target_workspace_id: z.string() }))
    .output(WorkspaceComparisonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesSeedFullDiffTargetWorkspaceId: t.procedure
    .input(z.object({ workspace: z.string(), target_workspace_id: z.string() }))
    .output(
      z.object({
        candidates: z
          .int()
          .meta({ description: 'Number of candidate items the comparison will evaluate' }),
        scanned_at: z.iso.datetime({ offset: true }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesResetDiffTallyForkWorkspaceId: t.procedure
    .input(z.object({ workspace: z.string(), fork_workspace_id: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesListPendingInvites: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.array(WorkspaceInviteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetPublicSettings: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetSettings: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetDeployTo: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.object({ deploy_to: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceRemoteDeployTarget: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(RemoteDeployStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceRemoteDeployTarget: t.procedure
    .input(z.object({ workspace: z.string(), target: RemoteDeployTargetSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceRemoteDeployConnect: t.procedure
    .input(z.object({ workspace: z.string(), token: z.string(), target: RemoteDeployTargetSchema }))
    .output(RemoteDeployConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceRemoteDeployDisconnect: t.procedure
    .input(z.object({ workspace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesIsPremium: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesBillableSeats: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesPremiumInfo: t.procedure
    .input(
      z.object({ workspace: z.string(), skip_subscription_fetch: z.boolean().exactOptional() }),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesThresholdAlert: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(
      z.object({
        threshold_alert_amount: z.number().exactOptional(),
        last_alert_sent: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesThresholdAlert: t.procedure
    .input(z.object({ workspace: z.string(), threshold_alert_amount: z.number().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesRebuildDependencyMap: t.procedure
    .input(z.object({ workspace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetDependentsImportedPath: t.procedure
    .input(z.object({ workspace: z.string(), imported_path: z.string() }))
    .output(z.array(DependencyDependentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetImportsImporterPath: t.procedure
    .input(z.object({ workspace: z.string(), importer_path: z.string() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesGetDependentsAmounts: t.procedure
    .input(z.object({ workspace: z.string(), body: z.array(z.string()) }))
    .output(z.array(DependentsAmountSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetDependencyMap: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.array(DependencyMapSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditSlackCommand: t.procedure
    .input(z.object({ workspace: z.string(), slack_command_script: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesSlackOauthConfig: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesSlackOauthConfig: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        slack_oauth_client_id: z.string(),
        slack_oauth_client_secret: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceWorkspacesSlackOauthConfig: t.procedure
    .input(z.object({ workspace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesSlackSigningSecret: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        slack_signing_secret: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditTeamsCommand: t.procedure
    .input(z.object({ workspace: z.string(), slack_command_script: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesAvailableTeamsIds: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesAvailableTeamsChannels: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesConnectTeams: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        team_id: z.string().exactOptional(),
        team_name: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesConnectSlack: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        bot_token: z
          .string()
          .meta({ description: 'xoxb-... bot token obtained at api.slack.com/apps' }),
        team_id: z.string(),
        team_name: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesRunSlackMessageTestJob: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        hub_script_path: z.string().exactOptional(),
        channel: z.string().exactOptional(),
        test_msg: z.string().exactOptional(),
      }),
    )
    .output(z.object({ job_uuid: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesRunTeamsMessageTestJob: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        hub_script_path: z.string().exactOptional(),
        channel: z.string().exactOptional(),
        test_msg: z.string().exactOptional(),
      }),
    )
    .output(z.object({ job_uuid: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditAutoInvite: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditInstanceGroups: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        groups: z.array(z.string()).exactOptional(),
        roles: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditWebhook: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditCopilotConfig: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesSettingsDocument: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        secrets: z.enum(['redacted', 'encrypted']).exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesSettingsDocument: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetCopilotSettingsState: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(
      z.object({
        has_instance_ai_config: z.boolean(),
        uses_instance_ai_config: z.boolean(),
        instance_ai_summary: InstanceAISummarySchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetCopilotInfo: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(AIConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditErrorHandler: t.procedure
    .input(z.object({ workspace: z.string(), body: EditErrorHandlerSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditVariableExpirationHandler: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditSuccessHandler: t.procedure
    .input(z.object({ workspace: z.string(), body: EditSuccessHandlerSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditLargeFileStorageConfig: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        large_file_storage: LargeFileStorageSchema.exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditDbtWarehouses: t.procedure
    .input(z.object({ workspace: z.string(), dbt_warehouses: DbtWarehousesSchema.exactOptional() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDbtRunProgress: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        body: z.array(
          z.object({
            asset_path: z.string(),
            status: z.string(),
            row_count: z.int().exactOptional(),
            error: z.string().exactOptional(),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceDbtWarehouseName: t.procedure
    .input(z.object({ workspace: z.string(), name: z.string() }))
    .output(DbtWarehouseConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceDbtWarehouseExistsName: t.procedure
    .input(z.object({ workspace: z.string(), name: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesListDucklakes: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceDataMetricsList: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        table: z.string().exactOptional(),
        path_prefix: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesListDatatables: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesDatatablePermissionsDatatableName: t.procedure
    .input(z.object({ workspace: z.string(), datatable_name: z.string() }))
    .output(DatatablePermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDatatablePermissionsDatatableName: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesDatatableAclDatatableName: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        datatable_name: z.string(),
        kind: z.enum(['database', 'schema', 'table']),
        schema: z.string().exactOptional(),
        table: z.string().exactOptional(),
      }),
    )
    .output(DatatableAclInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDatatableAclDatatableNamePlan: t.procedure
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
    .output(AclPlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDatatableAclDatatableNameApply: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesDatatableUsableRolesDatatableName: t.procedure
    .input(z.object({ workspace: z.string(), datatable_name: z.string() }))
    .output(
      z.object({ permissioned: z.boolean(), roles: z.array(z.string()), default_role: z.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesListDatatableSchemas: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.array(DataTableSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesTestDatatableConnectionDatatableName: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesListDatatableTables: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        datatable_name: z.string().exactOptional(),
        role_for: z.string().exactOptional(),
        role: z.string().exactOptional(),
      }),
    )
    .output(z.array(DataTableTablesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetDatatableTableSchema: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        datatable_name: z.string(),
        schema_name: z.string(),
        table_name: z.string(),
        role: z.string().exactOptional(),
      }),
    )
    .output(DataTableTableSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditDucklakeConfig: t.procedure
    .input(z.object({ workspace: z.string(), settings: DucklakeSettingsSchema }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditDatatableConfig: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesRunDatatableMigrationsDatatableName: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        datatable_name: z.string(),
        up_to: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        only: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesRollbackDatatableMigrationsDatatableName: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        datatable_name: z.string(),
        only: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesListDatatableMigrations: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.array(DatatableMigrationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesDatatableMigrationsStatusDatatableName: t.procedure
    .input(z.object({ workspace: z.string(), datatable_name: z.string() }))
    .output(
      z.object({
        enabled: z.boolean(),
        migrations: z.array(DatatableMigrationWithStatusSchema),
        error: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEnableDatatableMigrationsDatatableName: t.procedure
    .input(z.object({ workspace: z.string(), datatable_name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDisableDatatableMigrationsDatatableName: t.procedure
    .input(z.object({ workspace: z.string(), datatable_name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesCreateDatatableMigrationDatatableName: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        datatable_name: z.string(),
        name: z.string(),
        code_up: z.string(),
        code_down: z.string().exactOptional(),
      }),
    )
    .output(DatatableMigrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceWorkspacesDeleteDatatableMigrationDatatableNameTimestamp: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        datatable_name: z.string(),
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesUpsertDatatableMigrationDatatableName: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesGenerateInitialDatatableMigrationDatatableName: t.procedure
    .input(z.object({ workspace: z.string(), datatable_name: z.string() }))
    .output(DatatableMigrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesCreatePgDatabase: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDropForkedDatatableDatabases: t.procedure
    .input(z.object({ workspace: z.string(), datatable_names: z.array(z.string()) }))
    .output(z.array(z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDropForkedDucklakeNamespaces: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.array(z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesImportPgDatabase: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesExportPgSchema: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        source: z
          .string()
          .meta({ description: "Source database: 'datatable://name' or '$res:path'" }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesGetDatatableFullSchema: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGitSyncEnabled: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(
      z.object({
        enabled: z.boolean().exactOptional(),
        reason: z.string().nullable().exactOptional(),
        max_repos: z.int().nullable().exactOptional(),
        user_count: z.int().nullable().exactOptional(),
        max_users: z.int().nullable().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGitSyncDeployMode: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditGitSyncConfig: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        git_sync_settings: WorkspaceGitSyncSettingsSchema.exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditGitSyncRepository: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        git_repo_resource_path: z
          .string()
          .meta({ description: 'The resource path of the git repository to update' }),
        repository: GitRepositorySettingsSchema,
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceWorkspacesDeleteGitSyncRepository: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        git_repo_resource_path: z
          .string()
          .meta({ description: 'The resource path of the git repository to delete' }),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditDeployUiConfig: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        deploy_ui_settings: WorkspaceDeployUISettingsSchema.exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditDefaultApp: t.procedure
    .input(z.object({ workspace: z.string(), default_app_path: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditAddAdminsAndDevelopersToForks: t.procedure
    .input(z.object({ workspace: z.string(), add_admins_and_developers_to_forks: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEditGuestJwtKey: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGuestUsage: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(GuestUsageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesDefaultScripts: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(WorkspaceDefaultScriptsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesDefaultScripts: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        order: z.array(z.string()).exactOptional(),
        hidden: z.array(z.string()).exactOptional(),
        default_script_content: z.record(z.string(), z.string()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesSetEnvironmentVariable: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesEncryptionKey: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.object({ key: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesEncryptionKey: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        new_key: z.string(),
        skip_reencrypt: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesDefaultApp: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(
      z.object({
        default_app_path: z.string().exactOptional(),
        default_app_raw: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesUsage: t.procedure.input(z.object({ workspace: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWWorkspaceWorkspacesUsedTriggers: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersList: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersListAddable: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        search: z.string().exactOptional(),
        per_page: z.int().exactOptional(),
      }),
    )
    .output(z.array(z.object({ email: z.string(), username: z.string().exactOptional() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersListUsage: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.array(UserUsageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersListUsernames: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceUsersUsernameToEmailUsername: t.procedure
    .input(z.object({ workspace: z.string(), username: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOidcTokenAudience: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        audience: z.string(),
        expires_in: z.number().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceVariablesCreate: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        already_encrypted: z.boolean().exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceVariablesEncrypt: t.procedure
    .input(z.object({ workspace: z.string(), body: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceVariablesExternalSecretPrefixes: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceVariablesDeletePath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceVariablesDeleteBulk: t.procedure
    .input(z.object({ workspace: z.string(), paths: z.array(z.string()) }))
    .output(z.array(z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceVariablesUpdatePath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        already_encrypted: z.boolean().exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceVariablesGetPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        decrypt_secret: z.boolean().exactOptional(),
        include_encrypted: z.boolean().exactOptional(),
        get_draft: z.boolean().exactOptional(),
      }),
    )
    .output(z.intersection(ListableVariableSchema, UserDraftOverlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceVariablesGetValuePath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        allow_cache: z.boolean().exactOptional(),
      }),
    )
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceVariablesExistsPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceVariablesList: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path_start: z.string().exactOptional(),
        path: z.string().exactOptional(),
        description: z.string().exactOptional(),
        value: z.string().exactOptional(),
        broad_filter: z.string().exactOptional(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(ListableVariableSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceVariablesListContextual: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.array(ContextualVariableSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesGetSecondaryStorageNames: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        include_default: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesCriticalAlerts: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        page: z
          .int()
          .default(1)
          .meta({ description: 'The page number to retrieve (minimum value is 1)' })
          .exactOptional(),
        page_size: z
          .int()
          .max(100)
          .default(10)
          .meta({ description: 'Number of alerts per page (maximum is 100)' })
          .exactOptional(),
        acknowledged: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Filter by acknowledgment status; true for acknowledged, false for unacknowledged, and omit for all alerts',
          })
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesCriticalAlertsIdAcknowledge: t.procedure
    .input(z.object({ workspace: z.string(), id: z.int() }))
    .output(z.string().meta({ examples: ['Critical alert acknowledged'] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesCriticalAlertsAcknowledgeAll: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.string().meta({ examples: ['All unacknowledged critical alerts acknowledged'] }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesCriticalAlertsMute: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesProtectionRules: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.array(ProtectionRulesetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesProtectionRules: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesPasswordLoginMembers: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(
      z.array(z.object({ username: z.string(), email: z.string(), groups: z.array(z.string()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesProtectionRulesRuleName: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceWorkspacesProtectionRulesRuleName: t.procedure
    .input(z.object({ workspace: z.string(), rule_name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceDeploymentRequestEligibleDeployers: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.array(DeploymentRequestEligibleDeployerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceDeploymentRequestOpen: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(DeploymentRequestSchema.nullable())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDeploymentRequest: t.procedure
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
    .output(DeploymentRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDeploymentRequestIdCancel: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDeploymentRequestIdCloseMerged: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDeploymentRequestIdComment: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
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
    .output(DeploymentRequestCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesLogFeatureUsage: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesCloudQuotas: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesPruneVersions: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        resource_type: z.enum(['scripts', 'flows', 'apps', 'resources']),
      }),
    )
    .output(z.object({ pruned: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesListWsSpecific: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.array(z.object({ item_kind: z.string(), path: z.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspacesListWsSpecificVersions: t.procedure
    .input(
      z.object({ workspace: z.string(), kind: z.enum(['resource', 'variable']), path: z.string() }),
    )
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesSetWsSpecific: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        item_kind: z.enum(['resource', 'variable']),
        path: z.string(),
        value: z.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspacesPublicAppRateLimit: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOauthConnectSlackCallback: t.procedure
    .input(z.object({ workspace: z.string(), code: z.string(), state: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOauthCreateAccount: t.procedure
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
        variable: CreateVariableSchema.meta({
          description:
            "The variable holding this account's access token. It is created with the account, in one transaction and with the same checks as createVariable, and linked to it so it refreshes through it.",
        }).exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOauthConnectClientCredentialsClient: t.procedure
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
    .output(TokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOauthRefreshTokenId: t.procedure
    .input(z.object({ workspace: z.string(), id: z.int(), path: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOauthDisconnectId: t.procedure
    .input(z.object({ workspace: z.string(), id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOauthDisconnectSlack: t.procedure
    .input(z.object({ workspace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOauthDisconnectTeams: t.procedure
    .input(z.object({ workspace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesCreate: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        update_if_exists: z.boolean().exactOptional(),
        skip_ci_tests: z.boolean().exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceResourcesDeletePath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceResourcesDeleteBulk: t.procedure
    .input(z.object({ workspace: z.string(), paths: z.array(z.string()) }))
    .output(z.array(z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesUpdatePath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        skip_ci_tests: z.boolean().exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesUpdateValuePath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string(), value: z.any().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesHistoryPPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.object({ versions: z.array(ResourceVersionSchema), versioned: z.boolean() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceResourcesHistoryPPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesHistoryVId: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.intersection(
        ResourceVersionSchema,
        z.object({ value: z.any().exactOptional(), missing_references: z.array(z.string()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesHistoryRestoreVId: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesGetPath: t.procedure
    .input(
      z.object({ workspace: z.string(), path: z.string(), get_draft: z.boolean().exactOptional() }),
    )
    .output(z.intersection(ListableResourceSchema, UserDraftOverlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesGetValueInterpolatedPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        job_id: z.uuid().exactOptional(),
        allow_cache: z.boolean().exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesGetValuePath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesGitCommitHashPath: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesExistsPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesList: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        resource_type: z.string().exactOptional(),
        resource_type_exclude: z.string().exactOptional(),
        path_start: z.string().exactOptional(),
        path: z.string().exactOptional(),
        description: z.string().exactOptional(),
        value: z.string().exactOptional(),
        broad_filter: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.boolean().exactOptional(),
        starred_only: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(ListableResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesListSearch: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesMcpToolsPath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesMcpCallToolPath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesListNamesName: t.procedure
    .input(z.object({ workspace: z.string(), name: z.string() }))
    .output(z.array(z.object({ name: z.string(), path: z.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesTypeCreate: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesFileResourceTypeToFileExtMap: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(
      z.record(
        z.string(),
        z.object({
          format_extension: z.string().nullable().exactOptional(),
          is_fileset: z.boolean().exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceResourcesTypeDeletePath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesTypeUpdatePath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesTypeGetPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(ResourceTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesTypeExistsPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesTypeList: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.array(ResourceTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesTypeListnames: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesTypeResourceCounts: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.array(z.object({ resource_type: z.string(), count: z.int() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceResourcesTypeHubInfo: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceResourcesTypeHubPickName: t.procedure
    .input(z.object({ workspace: z.string(), name: z.string() }))
    .output(z.object({ success: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNpmProxyConfig: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.object({ registry_configured: z.boolean() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNpmProxyMetadataPackage: t.procedure
    .input(z.object({ workspace: z.string(), package: z.string() }))
    .output(
      z.object({
        tags: z.record(z.string(), z.string()).exactOptional(),
        versions: z.array(z.string()).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNpmProxyResolvePackage: t.procedure
    .input(
      z.object({ workspace: z.string(), package: z.string(), tag: z.string().exactOptional() }),
    )
    .output(z.object({ version: z.string().nullable().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNpmProxyFiletreePackageVersion: t.procedure
    .input(z.object({ workspace: z.string(), package: z.string(), version: z.string() }))
    .output(
      z.object({
        default: z.string().exactOptional(),
        files: z.array(z.object({ name: z.string().exactOptional() })).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNpmProxyFilePackageVersionFilepath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        package: z.string(),
        version: z.string(),
        filepath: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNpmProxyTarballPackageVersion: t.procedure
    .input(z.object({ workspace: z.string(), package: z.string(), version: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceEmbeddingsQueryResourceTypes: t.procedure
    .input(z.object({ workspace: z.string(), text: z.string(), limit: z.number().exactOptional() }))
    .output(
      z.array(z.object({ name: z.string(), score: z.number(), schema: z.any().exactOptional() })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsListSearch: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.array(z.object({ path: z.string(), content: z.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsList: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        order_desc: z.boolean().exactOptional(),
        created_by: z.string().exactOptional(),
        path_start: z.string().exactOptional(),
        path_exact: z.string().exactOptional(),
        first_parent_hash: z.string().exactOptional(),
        last_parent_hash: z.string().exactOptional(),
        parent_hash: z.string().exactOptional(),
        show_archived: z.boolean().exactOptional(),
        include_without_main: z.boolean().exactOptional(),
        include_draft_only: z.boolean().exactOptional(),
        is_template: z.boolean().exactOptional(),
        kinds: z.string().exactOptional(),
        starred_only: z.boolean().exactOptional(),
        with_deployment_msg: z.boolean().exactOptional(),
        languages: z.string().exactOptional(),
        without_description: z.boolean().exactOptional(),
        dedicated_worker: z.boolean().exactOptional(),
        label: z.string().exactOptional(),
      }),
    )
    .output(z.array(ListableScriptSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsListPaths: t.procedure
    .input(z.object({ workspace: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceDraftsList: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        all_users: z.boolean().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceDraftsGetKindPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        kind: UserDraftItemKindSchema,
        path: z.string(),
        username: z.string().exactOptional(),
      }),
    )
    .output(z.object({ value: z.any(), created_at: z.iso.datetime({ offset: true }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceDraftsGetOwnKindPath: t.procedure
    .input(z.object({ workspace: z.string(), kind: UserDraftItemKindSchema, path: z.string() }))
    .output(z.object({ value: z.any(), created_at: z.iso.datetime({ offset: true }) }).nullable())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDraftsUpdateKindPath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDraftsDeleteForUserKindPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        kind: UserDraftItemKindSchema,
        path: z.string(),
        username: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDraftsMoveKindPath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDraftsTransfer: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceDraftsMigrateLegacyKindPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        kind: UserDraftItemKindSchema,
        path: z.string(),
        action: z
          .enum(['delete', 'assign_to_self'])
          .meta({ description: 'delete the legacy draft, or take ownership of it.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsCreate: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        skip_ci_tests: z.boolean().exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsUpdatePath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        skip_ci_tests: z.boolean().exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsToggleWorkspaceErrorHandlerPPath: t.procedure
    .input(
      z.object({ workspace: z.string(), path: z.string(), muted: z.boolean().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkersCustomTags: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspaceDependenciesCreate: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspaceDependenciesArchiveLanguage: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        language: ScriptLangSchema,
        name: z.string().exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWorkspaceDependenciesDeleteLanguage: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        language: ScriptLangSchema,
        name: z.string().exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspaceDependenciesList: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.array(WorkspaceDependenciesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWorkspaceDependenciesGetLatestLanguage: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        language: ScriptLangSchema,
        name: z.string().exactOptional(),
      }),
    )
    .output(WorkspaceDependenciesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsArchivePPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsArchiveHHash: t.procedure
    .input(z.object({ workspace: z.string(), hash: z.string() }))
    .output(ScriptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsDeleteHHash: t.procedure
    .input(z.object({ workspace: z.string(), hash: z.string() }))
    .output(ScriptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsDeletePPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        keep_captures: z.boolean().exactOptional(),
      }),
    )
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceScriptsDeleteBulk: t.procedure
    .input(z.object({ workspace: z.string(), paths: z.array(z.string()) }))
    .output(z.array(z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsGetPPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        with_starred_info: z.boolean().exactOptional(),
        get_draft: z.boolean().exactOptional(),
      }),
    )
    .output(z.intersection(ScriptSchema, UserDraftOverlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsGetTriggersCountPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(TriggersCountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsListTokensPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.array(TruncatedTokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsHistoryPPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
      }),
    )
    .output(z.array(ScriptHistorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsListPathsFromWorkspaceRunnablePath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsGetLatestVersionPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(ScriptHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsHistoryUpdateHHashPPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        hash: z.string(),
        path: z.string(),
        deployment_msg: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsListDedicatedWithDeps: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsRawPPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsExistsPPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsGetHHash: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        hash: z.string(),
        with_starred_info: z.boolean().exactOptional(),
        authed: z.boolean().exactOptional(),
      }),
    )
    .output(ScriptSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsRawHPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsDeploymentStatusHHash: t.procedure
    .input(z.object({ workspace: z.string(), hash: z.string() }))
    .output(
      z.object({
        lock: z.string().exactOptional(),
        lock_error_logs: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceScriptsCiTestResultsKindPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        kind: z.enum(['script', 'flow', 'resource']),
        path: z.string(),
      }),
    )
    .output(z.array(CiTestResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsCiTestResultsBatch: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        items: z.array(
          z.object({ path: z.string(), kind: z.enum(['script', 'flow', 'resource']) }),
        ),
      }),
    )
    .output(z.record(z.string(), z.array(CiTestResultSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsTriggerCiTestsBatch: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        items: z.array(
          z.object({ path: z.string(), kind: z.enum(['script', 'flow', 'resource']) }),
        ),
        ignore_pending: z.boolean().exactOptional(),
      }),
    )
    .output(z.object({ pending: z.array(z.string()), job_ids: z.array(z.uuid()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsCheckSchemaContracts: t.procedure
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
    .output(z.object({ warnings: z.array(ContractWarningSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsRawTempStore: t.procedure
    .input(z.object({ workspace: z.string(), body: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceScriptsRawTempDiff: t.procedure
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
    .output(z.array(z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsListSelectedJobGroups: t.procedure
    .input(z.object({ workspace: z.string(), body: z.array(z.uuid()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunPPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        scheduled_for: z.iso.datetime({ offset: true }).exactOptional(),
        scheduled_in_secs: z.int().exactOptional(),
        skip_preprocessor: z.boolean().exactOptional(),
        parent_job: z.uuid().exactOptional(),
        tag: z.string().exactOptional(),
        cache_ttl: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        retry: z.string().exactOptional(),
        invisible_to_owner: z.boolean().exactOptional(),
        body: ScriptArgsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRunWaitResultPPath: t.procedure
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
        skip_preprocessor: z.boolean().exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunWaitResultPPath: t.procedure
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
        skip_preprocessor: z.boolean().exactOptional(),
        body: ScriptArgsSchema,
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunWaitResultFPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        include_header: z.string().exactOptional(),
        queue_limit: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        skip_preprocessor: z.boolean().exactOptional(),
        memory_id: z.string().exactOptional(),
        take_over: z.boolean().exactOptional(),
        body: ScriptArgsSchema,
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRunWaitResultFvVersion: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        version: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_header: z.string().exactOptional(),
        queue_limit: z.string().exactOptional(),
        payload: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        skip_preprocessor: z.boolean().exactOptional(),
        memory_id: z.string().exactOptional(),
        take_over: z.boolean().exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunWaitResultFvVersion: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        version: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_header: z.string().exactOptional(),
        queue_limit: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        skip_preprocessor: z.boolean().exactOptional(),
        memory_id: z.string().exactOptional(),
        take_over: z.boolean().exactOptional(),
        body: ScriptArgsSchema,
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRunAndStreamFPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        include_header: z.string().exactOptional(),
        queue_limit: z.string().exactOptional(),
        payload: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        skip_preprocessor: z.boolean().exactOptional(),
        memory_id: z.string().exactOptional(),
        take_over: z.boolean().exactOptional(),
        poll_delay_ms: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunAndStreamFPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        include_header: z.string().exactOptional(),
        queue_limit: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        skip_preprocessor: z.boolean().exactOptional(),
        memory_id: z.string().exactOptional(),
        take_over: z.boolean().exactOptional(),
        poll_delay_ms: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        body: ScriptArgsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRunAndStreamFvVersion: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        version: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_header: z.string().exactOptional(),
        queue_limit: z.string().exactOptional(),
        payload: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        skip_preprocessor: z.boolean().exactOptional(),
        memory_id: z.string().exactOptional(),
        take_over: z.boolean().exactOptional(),
        poll_delay_ms: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunAndStreamFvVersion: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        version: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        include_header: z.string().exactOptional(),
        queue_limit: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        skip_preprocessor: z.boolean().exactOptional(),
        memory_id: z.string().exactOptional(),
        take_over: z.boolean().exactOptional(),
        poll_delay_ms: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        body: ScriptArgsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRunAndStreamPPath: t.procedure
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
        skip_preprocessor: z.boolean().exactOptional(),
        poll_delay_ms: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunAndStreamPPath: t.procedure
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
        skip_preprocessor: z.boolean().exactOptional(),
        poll_delay_ms: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        body: ScriptArgsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRunAndStreamHHash: t.procedure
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
        skip_preprocessor: z.boolean().exactOptional(),
        poll_delay_ms: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunAndStreamHHash: t.procedure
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
        skip_preprocessor: z.boolean().exactOptional(),
        poll_delay_ms: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        body: ScriptArgsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsResultByIdFlowJobIdNodeId: t.procedure
    .input(z.object({ workspace: z.string(), flow_job_id: z.string(), node_id: z.string() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsFlowNestedApprovalsJobId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsFlowApprovalStepDetailJobIdStepId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsApprovalsWaiting: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsJobViewTokenId: t.procedure
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsJobPublicViewTokenId: t.procedure
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsListPaths: t.procedure.input(z.object({ workspace: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWWorkspaceFlowsListSearch: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.array(z.object({ path: z.string(), value: z.any() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceRunnablesList: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        order_by: z.enum(['updated', 'name']).exactOptional(),
        order_desc: z.boolean().exactOptional(),
        kinds: z.string().exactOptional(),
        show_archived: z.boolean().exactOptional(),
        include_without_main: z.boolean().exactOptional(),
        path_start: z.string().exactOptional(),
        paths: z.string().exactOptional(),
        label: z.string().exactOptional(),
        search: z.string().exactOptional(),
        search_any_order: z.boolean().exactOptional(),
        per_page: z.int().exactOptional(),
        cursor: z.string().exactOptional(),
        include_draft_only: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.object({ items: z.array(RunnableItemSchema), next_cursor: z.string().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceRunnablesCounts: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        kinds: z.string().exactOptional(),
        include_without_main: z.boolean().exactOptional(),
        include_draft_only: z.boolean().exactOptional(),
      }),
    )
    .output(
      z.object({
        counts: z
          .record(z.string(), z.int())
          .meta({ description: 'owner prefix (f/<folder> or u/<user>) to count' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsList: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        order_desc: z.boolean().exactOptional(),
        created_by: z.string().exactOptional(),
        path_start: z.string().exactOptional(),
        path_exact: z.string().exactOptional(),
        show_archived: z.boolean().exactOptional(),
        starred_only: z.boolean().exactOptional(),
        include_draft_only: z.boolean().exactOptional(),
        with_deployment_msg: z.boolean().exactOptional(),
        without_description: z.boolean().exactOptional(),
        dedicated_worker: z.boolean().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsHistoryPPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
      }),
    )
    .output(z.array(FlowVersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsGetLatestVersionPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(FlowVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsListPathsFromWorkspaceRunnableRunnableKindPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        runnable_kind: z.enum(['script', 'flow']),
        path: z.string(),
        match_path_start: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsListPathsLinkingAgentPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsGetVVersion: t.procedure
    .input(z.object({ workspace: z.string(), version: z.number() }))
    .output(FlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFlowsHistoryUpdateVVersion: t.procedure
    .input(z.object({ workspace: z.string(), version: z.number(), deployment_msg: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsGetPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        with_starred_info: z.boolean().exactOptional(),
        get_draft: z.boolean().exactOptional(),
      }),
    )
    .output(z.intersection(FlowSchema, UserDraftOverlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsDeploymentStatusPPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(
      z.object({ lock_error_logs: z.string().exactOptional(), job_id: z.uuid().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsGetTriggersCountPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(TriggersCountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsListTokensPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.array(TruncatedTokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFlowsToggleWorkspaceErrorHandlerPath: t.procedure
    .input(
      z.object({ workspace: z.string(), path: z.string(), muted: z.boolean().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowsExistsPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFlowsCreate: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        skip_ci_tests: z.boolean().exactOptional(),
        body: z.intersection(
          OpenFlowWPathSchema,
          z.object({
            deployment_message: z.string().exactOptional(),
            skip_draft_deletion: z
              .boolean()
              .meta({
                description:
                  'When true (set by the CLI / git sync), deploying this flow does not delete an existing user draft at the same path.',
              })
              .exactOptional(),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFlowsUpdatePath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        skip_ci_tests: z.boolean().exactOptional(),
        body: z.intersection(
          EditFlowSchema,
          z.object({
            deployment_message: z.string().exactOptional(),
            skip_draft_deletion: z
              .boolean()
              .meta({
                description:
                  'When true (set by the CLI / git sync), deploying this flow does not delete an existing user draft at the same path.',
              })
              .exactOptional(),
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFlowsArchivePath: t.procedure
    .input(
      z.object({ workspace: z.string(), path: z.string(), archived: z.boolean().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceFlowsDeletePath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        keep_captures: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowConversationsList: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        flow_path: z.string().exactOptional(),
        kind: z.enum(['test', 'deployed', 'all']).exactOptional(),
        mine: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(FlowConversationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSlackAgentsChannels: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.array(SlackAgentChannelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSlackAgentsAvailableChannels: t.procedure
    .input(z.object({ workspace: z.string(), cursor: z.string().exactOptional() }))
    .output(
      z.object({
        channels: z.array(z.object({ id: z.string(), name: z.string() })),
        next_cursor: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSlackAgentsStatus: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSlackAgentsAgentChannelsPath: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSlackAgentsAgentChannelsPath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceSlackAgentsAgentChannelsPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string(), channel_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFlowConversationsUpdateConversationId: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        conversation_id: z.uuid(),
        title: z.string().meta({ description: "the chat's name" }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceFlowConversationsDeleteConversationId: t.procedure
    .input(z.object({ workspace: z.string(), conversation_id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFlowConversationsConversationIdMessages: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        conversation_id: z.uuid(),
        after_seq: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(z.array(FlowConversationMessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiComplete: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        system: z.string(),
        user: z.string(),
        model: AIProviderModelSchema.meta({
          description:
            "defaults to the AI config's default model. Must be enabled in the AI settings, or be the default, metadata or code-completion model.\n",
        }).exactOptional(),
        max_tokens: z.int().exactOptional(),
      }),
    )
    .output(z.object({ text: z.string(), model: AIProviderModelSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiWebSearch: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiWebFetch: t.procedure
    .input(z.object({ workspace: z.string(), url: z.string() }))
    .output(
      z.object({
        url: z.string(),
        title: z.string().exactOptional(),
        content: z.string(),
        truncated: z.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsDatasetsList: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.array(EvalDatasetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiEvalsDatasetsCreate: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsDatasetsGetPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(EvalDatasetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiEvalsDatasetsUpdatePath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiEvalsDatasetsDeletePath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsCasesListPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
      }),
    )
    .output(z.object({ cases: z.array(EvalCaseSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsSubjectState: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(
      z.object({
        version: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsRunPayload: t.procedure
    .input(z.object({ workspace: z.string(), job_id: z.uuid() }))
    .output(
      z.object({
        run: z
          .object({})
          .meta({ description: 'The case, the answer, and every tool call the agent made.' }),
        rendered: z.string().meta({ description: 'The same run as a judge agent is shown it.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsScorerDefaults: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(
      z.object({
        judge_prompt: z
          .string()
          .meta({ description: 'The system prompt a judge agent is created with.' }),
        script_template: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsScorersRecent: t.procedure
    .input(z.object({ workspace: z.string(), kind: z.enum(['script', 'agent']).exactOptional() }))
    .output(
      z.array(
        z.intersection(
          ScorerSchema,
          z.object({ dataset: z.string().meta({ description: 'The dataset it is a column of.' }) }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiEvalsExperimentsRun: t.procedure
    .input(z.object({ workspace: z.string(), dataset: z.string(), subject: EvalSubjectSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiEvalsExperimentsCollect: t.procedure
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .output(z.int())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsExperimentsListAll: t.procedure
    .input(z.object({ workspace: z.string(), subject_path: z.string().exactOptional() }))
    .output(z.array(EvalExperimentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiEvalsExperimentsResultsPath: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePathAutocompleteListPaths: t.procedure
    .input(z.object({ workspace: z.string(), force: z.boolean().exactOptional() }))
    .output(z.object({ paths: z.array(z.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceRawAppsList: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        order_desc: z.boolean().exactOptional(),
        created_by: z.string().exactOptional(),
        path_start: z.string().exactOptional(),
        path_exact: z.string().exactOptional(),
        starred_only: z.boolean().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(ListableRawAppSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSharedUiGet: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSharedUiList: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSharedUiVersion: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(
      z.object({
        version: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWWorkspaceSharedUi: t.procedure
    .input(z.object({ workspace: z.string(), files: z.record(z.string(), z.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiUsage: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        days: z.int().min(1).max(365).exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiUsage: t.procedure
    .input(z.object({ workspace: z.string(), events: z.array(AITokenUsageEventSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiSessionToolsName: t.procedure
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
    .output(z.object({ text: z.string(), is_error: z.boolean(), effects: z.array(z.any()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiSessionToolsSecretRequestOpen: t.procedure
    .input(z.object({ workspace: z.string(), token: z.string() }))
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiSessionsList: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiSessionsPull: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiSessionsPush: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiSharedArtifactsShare: t.procedure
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
    .output(SharedAiArtifactInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiSharedArtifactsStatus: t.procedure
    .input(z.object({ workspace: z.string(), artifact_id: z.string() }))
    .output(
      z.object({ retention_secs: z.int(), share: SharedAiArtifactInfoSchema.exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiSharedArtifactsList: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.array(SharedAiArtifactInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiSharedArtifactsGetId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceAiSharedArtifactsDeleteId: t.procedure
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiSharedSessionsShare: t.procedure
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
    .output(SharedAiSessionInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiSharedSessionsStatus: t.procedure
    .input(z.object({ workspace: z.string(), session_id: z.string() }))
    .output(z.object({ share: SharedAiSessionInfoSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiSharedSessionsList: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAiSharedSessionsSetPublicId: t.procedure
    .input(z.object({ workspace: z.string(), id: z.uuid(), is_public: z.boolean() }))
    .output(SharedAiSessionInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAiUSharedSessionsGetId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceAiSharedSessionsOpenedId: t.procedure
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceAiSharedSessionsDeleteId: t.procedure
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsGetDataVSecretWithExtension: t.procedure
    .input(z.object({ workspace: z.string(), secretWithExtension: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsListSearch: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.array(z.object({ path: z.string(), value: z.any() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsList: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        order_desc: z.boolean().exactOptional(),
        created_by: z.string().exactOptional(),
        path_start: z.string().exactOptional(),
        path_exact: z.string().exactOptional(),
        starred_only: z.boolean().exactOptional(),
        include_draft_only: z.boolean().exactOptional(),
        with_deployment_msg: z.boolean().exactOptional(),
        label: z.string().exactOptional(),
      }),
    )
    .output(z.array(ListableAppSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsCreate: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsCreateRaw: t.procedure
    .input(z.object({ workspace: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsExistsPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsGetPPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        with_starred_info: z.boolean().exactOptional(),
        get_draft: z.boolean().exactOptional(),
        raw_app: z.boolean().exactOptional(),
      }),
    )
    .output(z.intersection(AppWithLastVersionSchema, UserDraftOverlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsPreviewSdkToken: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsEmbedTokenPPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        sdk_consent: z.boolean().exactOptional(),
      }),
    )
    .output(EmbedTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsGetLitePath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(AppWithLastVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsHistoryPPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
      }),
    )
    .output(z.array(AppHistorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsGetLatestVersionPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(AppHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsListPathsFromWorkspaceRunnableRunnableKindPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        runnable_kind: z.enum(['script', 'flow']),
        path: z.string(),
      }),
    )
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsHistoryUpdateAIdVVersion: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        id: z.int(),
        version: z.int(),
        deployment_msg: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsUGuestEntryPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(GuestEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsUPublicAppPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(AppWithLastVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsUEmbedTokenSecret: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        secret: z.string(),
        sdk_consent: z.boolean().exactOptional(),
      }),
    )
    .output(EmbedTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsUPublicResourcePath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsSecretOfPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsSecretOfLatestVersionPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsGetVId: t.procedure
    .input(z.object({ workspace: z.string(), id: z.int() }))
    .output(AppWithLastVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceAppsDeletePath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsUpdatePath: t.procedure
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
    .output(AppDeployedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsCreateRawSource: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsUpdateRawSourcePath: t.procedure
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
    .output(AppDeployedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsUpdateRawPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(AppDeployedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsCustomPathExistsCustomPath: t.procedure
    .input(z.object({ workspace: z.string(), custom_path: z.string() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsSignS3Objects: t.procedure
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
    .output(z.array(S3ObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsUExecuteComponentPath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAppsUUploadS3FilePath: t.procedure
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
    .output(z.object({ file_key: z.string(), delete_token: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceAppsUDeleteS3File: t.procedure
    .input(z.object({ workspace: z.string(), delete_token: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsULoadFileMetadataPath: t.procedure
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
    .output(WindmillFileMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsULoadFilePreviewPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        file_key: z.string(),
        file_size_in_bytes: z.int().exactOptional(),
        file_mime_type: z.string().exactOptional(),
        csv_separator: z.string().exactOptional(),
        csv_has_header: z.boolean().exactOptional(),
        read_bytes_from: z.int(),
        read_bytes_length: z.int(),
        storage: z.string().exactOptional(),
        sig: z.string().exactOptional(),
        exp: z.string().exactOptional(),
      }),
    )
    .output(WindmillFilePreviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsULoadParquetPreviewPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        file_key: z.string(),
        offset: z.number().exactOptional(),
        limit: z.number().exactOptional(),
        sort_col: z.string().exactOptional(),
        sort_desc: z.boolean().exactOptional(),
        search_col: z.string().exactOptional(),
        search_term: z.string().exactOptional(),
        storage: z.string().exactOptional(),
        filters: z.string().exactOptional(),
        sig: z.string().exactOptional(),
        exp: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsULoadCsvPreviewPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        file_key: z.string(),
        offset: z.number().exactOptional(),
        limit: z.number().exactOptional(),
        sort_col: z.string().exactOptional(),
        sort_desc: z.boolean().exactOptional(),
        search_col: z.string().exactOptional(),
        search_term: z.string().exactOptional(),
        storage: z.string().exactOptional(),
        csv_separator: z.string().exactOptional(),
        csv_has_header: z.boolean().exactOptional(),
        filters: z.string().exactOptional(),
        sig: z.string().exactOptional(),
        exp: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsULoadTableCountPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        file_key: z.string(),
        search_col: z.string().exactOptional(),
        search_term: z.string().exactOptional(),
        storage: z.string().exactOptional(),
        csv_separator: z.string().exactOptional(),
        csv_has_header: z.boolean().exactOptional(),
        filters: z.string().exactOptional(),
        sig: z.string().exactOptional(),
        exp: z.string().exactOptional(),
      }),
    )
    .output(z.object({ count: z.number().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAppsUDownloadS3ParquetFileAsCsvPath: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunFPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        scheduled_for: z.iso.datetime({ offset: true }).exactOptional(),
        scheduled_in_secs: z.int().exactOptional(),
        skip_preprocessor: z.boolean().exactOptional(),
        parent_job: z.uuid().exactOptional(),
        tag: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        include_header: z.string().exactOptional(),
        invisible_to_owner: z.boolean().exactOptional(),
        memory_id: z.string().exactOptional(),
        take_over: z.boolean().exactOptional(),
        body: ScriptArgsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunFvVersion: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        version: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        scheduled_for: z.iso.datetime({ offset: true }).exactOptional(),
        scheduled_in_secs: z.int().exactOptional(),
        skip_preprocessor: z.boolean().exactOptional(),
        parent_job: z.uuid().exactOptional(),
        tag: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        include_header: z.string().exactOptional(),
        invisible_to_owner: z.boolean().exactOptional(),
        memory_id: z.string().exactOptional(),
        take_over: z.boolean().exactOptional(),
        body: ScriptArgsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunBatchRerunJobs: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRestartFId: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        scheduled_for: z.iso.datetime({ offset: true }).exactOptional(),
        scheduled_in_secs: z.int().exactOptional(),
        parent_job: z.uuid().exactOptional(),
        tag: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        include_header: z.string().exactOptional(),
        invisible_to_owner: z.boolean().exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunHHash: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        hash: z.string(),
        scheduled_for: z.iso.datetime({ offset: true }).exactOptional(),
        scheduled_in_secs: z.int().exactOptional(),
        skip_preprocessor: z.boolean().exactOptional(),
        parent_job: z.uuid().exactOptional(),
        tag: z.string().exactOptional(),
        cache_ttl: z.string().exactOptional(),
        job_id: z.uuid().exactOptional(),
        retry: z.string().exactOptional(),
        include_header: z.string().exactOptional(),
        invisible_to_owner: z.boolean().exactOptional(),
        body: z.object({}),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunPreview: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        include_header: z.string().exactOptional(),
        invisible_to_owner: z.boolean().exactOptional(),
        timeout: z.int().exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunInlinePreview: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        content: z.string().meta({ description: 'The code to run' }),
        args: ScriptArgsSchema,
        language: ScriptLangSchema,
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunInlinePPath: t.procedure
    .input(
      z.object({ workspace: z.string(), path: z.string(), args: ScriptArgsSchema.exactOptional() }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunInlineHHash: t.procedure
    .input(
      z.object({ workspace: z.string(), hash: z.string(), args: ScriptArgsSchema.exactOptional() }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunWaitResultPreview: t.procedure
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
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsWorkflowAsCodeJobIdEntrypoint: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        job_id: z.string(),
        entrypoint: z.string(),
        args: ScriptArgsSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunDependencies: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        raw_scripts: z.array(RawScriptForDependenciesSchema),
        entrypoint: z.string(),
      }),
    )
    .output(z.object({ lock: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunDependenciesAsync: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        raw_scripts: z.array(RawScriptForDependenciesSchema),
        entrypoint: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunFlowDependenciesAsync: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string(), flow_value: FlowValueSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunFlowTestPath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunPreviewFlow: t.procedure
    .input(
      z
        .looseObject({
          workspace: z.string(),
          include_header: z.string().exactOptional(),
          invisible_to_owner: z.boolean().exactOptional(),
          job_id: z.uuid().exactOptional(),
          memory_id: z.string().exactOptional(),
          take_over: z.boolean().exactOptional(),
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
        })
        .refine((val) => ['content'].every((key) => key in val)),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunAgentPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        memory_id: z.string().exactOptional(),
        take_over: z.boolean().exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunWaitResultPreviewFlow: t.procedure
    .input(
      z
        .looseObject({
          workspace: z.string(),
          memory_id: z.string().exactOptional(),
          take_over: z.boolean().exactOptional(),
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
        })
        .refine((val) => ['content'].every((key) => key in val)),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRunDynamicSelect: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsQueueList: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        order_desc: z.boolean().exactOptional(),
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
        success: z.boolean().exactOptional(),
        scheduled_for_before_now: z.boolean().exactOptional(),
        job_kinds: z.string().exactOptional(),
        suspended: z.boolean().exactOptional(),
        running: z.boolean().exactOptional(),
        args: z.string().exactOptional(),
        result: z.string().exactOptional(),
        allow_wildcards: z.boolean().exactOptional(),
        tag: z.string().exactOptional(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        all_workspaces: z.boolean().exactOptional(),
        is_not_schedule: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(QueuedJobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsQueueCount: t.procedure
    .input(z.object({ workspace: z.string(), all_workspaces: z.boolean().exactOptional() }))
    .output(z.object({ database_length: z.int(), suspended: z.int().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsOldest: t.procedure
    .input(z.object({ workspace: z.string(), all_workspaces: z.boolean().exactOptional() }))
    .output(z.object({ created_at: z.iso.datetime({ offset: true }).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsCompletedCount: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.object({ database_length: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsCompletedCountJobs: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        completed_after_s_ago: z.int().exactOptional(),
        success: z.boolean().exactOptional(),
        tags: z.string().exactOptional(),
        all_workspaces: z.boolean().exactOptional(),
      }),
    )
    .output(z.int())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsListFilteredUuids: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        order_desc: z.boolean().exactOptional(),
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
        running: z.boolean().exactOptional(),
        scheduled_for_before_now: z.boolean().exactOptional(),
        job_kinds: z.string().exactOptional(),
        suspended: z.boolean().exactOptional(),
        args: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        result: z.string().exactOptional(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        is_skipped: z.boolean().exactOptional(),
        resolved: z.boolean().exactOptional(),
        is_flow_step: z.boolean().exactOptional(),
        has_null_parent: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        status: z.enum(['success', 'failure', 'canceled', 'skipped']).exactOptional(),
        all_workspaces: z.boolean().exactOptional(),
        is_not_schedule: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsQueueListFilteredUuids: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        order_desc: z.boolean().exactOptional(),
        created_by: z.string().exactOptional(),
        parent_job: z.uuid().exactOptional(),
        script_path_exact: z.string().exactOptional(),
        script_path_start: z.string().exactOptional(),
        schedule_path: z.string().exactOptional(),
        script_hash: z.string().exactOptional(),
        started_before: z.iso.datetime({ offset: true }).exactOptional(),
        started_after: z.iso.datetime({ offset: true }).exactOptional(),
        success: z.boolean().exactOptional(),
        scheduled_for_before_now: z.boolean().exactOptional(),
        job_kinds: z.string().exactOptional(),
        suspended: z.boolean().exactOptional(),
        running: z.boolean().exactOptional(),
        args: z.string().exactOptional(),
        result: z.string().exactOptional(),
        allow_wildcards: z.boolean().exactOptional(),
        tag: z.string().exactOptional(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        concurrency_key: z.string().exactOptional(),
        has_null_parent: z.boolean().exactOptional(),
        all_workspaces: z.boolean().exactOptional(),
        is_not_schedule: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsQueueRunNowId: t.procedure
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsQueueCancelSelection: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        force_cancel: z.boolean().exactOptional(),
        all_workspaces: z.boolean().exactOptional(),
        body: z.array(z.string()),
      }),
    )
    .output(z.array(z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsGetOtelTracesId: t.procedure
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceTriggerTriggerKindResumeSuspendedTriggerJobsTriggerPath: t.procedure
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
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceTriggerTriggerKindCancelSuspendedTriggerJobsTriggerPath: t.procedure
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
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsCompletedList: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        order_desc: z.boolean().exactOptional(),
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
        success: z.boolean().exactOptional(),
        status: z.enum(['success', 'failure', 'canceled', 'skipped']).exactOptional(),
        job_kinds: z.string().exactOptional(),
        args: z.string().exactOptional(),
        result: z.string().exactOptional(),
        allow_wildcards: z.boolean().exactOptional(),
        tag: z.string().exactOptional(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        is_skipped: z.boolean().exactOptional(),
        resolved: z.boolean().exactOptional(),
        is_flow_step: z.boolean().exactOptional(),
        has_null_parent: z.boolean().exactOptional(),
        is_not_schedule: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(CompletedJobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsCompletedExport: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
      }),
    )
    .output(z.array(ExportableCompletedJobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsCompletedImport: t.procedure
    .input(z.object({ workspace: z.string(), body: z.array(ExportableCompletedJobSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsQueueExport: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
      }),
    )
    .output(z.array(ExportableQueuedJobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsQueueImport: t.procedure
    .input(z.object({ workspace: z.string(), body: z.array(ExportableQueuedJobSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsDelete: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        body: z.array(z.uuid()).meta({ description: 'Array of job IDs to delete' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRecentRuns: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRecentRunsHide: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        items: z.array(z.object({ kind: z.enum(['script', 'flow', 'agent']), path: z.string() })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsRecentRunsUnhide: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        items: z.array(z.object({ kind: z.enum(['script', 'flow', 'agent']), path: z.string() })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsList: t.procedure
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
        running: z.boolean().exactOptional(),
        scheduled_for_before_now: z.boolean().exactOptional(),
        job_kinds: z.string().exactOptional(),
        suspended: z.boolean().exactOptional(),
        args: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        result: z.string().exactOptional(),
        allow_wildcards: z.boolean().exactOptional(),
        per_page: z.int().exactOptional(),
        trigger_kind: z.string().exactOptional(),
        is_skipped: z.boolean().exactOptional(),
        resolved: z.boolean().exactOptional(),
        is_flow_step: z.boolean().exactOptional(),
        has_null_parent: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        status: z.enum(['success', 'failure', 'canceled', 'skipped']).exactOptional(),
        all_workspaces: z.boolean().exactOptional(),
        is_not_schedule: z.boolean().exactOptional(),
        excludes_entrypoint_override: z.boolean().exactOptional(),
        broad_filter: z.string().exactOptional(),
      }),
    )
    .output(z.array(JobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetId: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        no_logs: z.boolean().exactOptional(),
        no_code: z.boolean().exactOptional(),
        approval_token: z.string().exactOptional(),
      }),
    )
    .output(JobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetRootJobIdId: t.procedure
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsWorkerIsDrainingId: t.procedure
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetLogsId: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        remove_ansi_warnings: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetFlowAllLogsId: t.procedure
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetFlowAllLogsStructuredId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetFlowAllResultsId: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        max_result_len: z.int().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetCompletedLogsTailId: t.procedure
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetArgsId: t.procedure
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsUQueueGetStartedAtByIds: t.procedure
    .input(z.object({ workspace: z.string(), body: z.array(z.string()) }))
    .output(z.array(z.iso.datetime({ offset: true })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetupdateId: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        running: z.boolean().exactOptional(),
        log_offset: z.int().exactOptional(),
        stream_offset: z.int().exactOptional(),
        get_progress: z.boolean().exactOptional(),
        no_logs: z.boolean().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetupdateSseId: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        running: z.boolean().exactOptional(),
        log_offset: z.int().exactOptional(),
        stream_offset: z.int().exactOptional(),
        get_progress: z.boolean().exactOptional(),
        only_result: z.boolean().exactOptional(),
        no_logs: z.boolean().exactOptional(),
        fast: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetLogFilePath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetFlowDebugInfoId: t.procedure
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUCompletedGetId: t.procedure
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .output(CompletedJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUCompletedGetResultId: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        suspended_job: z.string().exactOptional(),
        resume_id: z.int().exactOptional(),
        secret: z.string().exactOptional(),
        approver: z.string().exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUCompletedGetResultShapeId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUCompletedGetResultMaybeId: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        get_started: z.boolean().exactOptional(),
        wait_for_child: z.boolean().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUCompletedGetTimingId: t.procedure
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .output(
      z.object({
        created_at: z.iso.datetime({ offset: true }),
        started_at: z.iso.datetime({ offset: true }).exactOptional(),
        duration_ms: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUDispatchEventsId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsAssetDispatchEdges: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsCompletedDeleteId: t.procedure
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .output(CompletedJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsCompletedResolve: t.procedure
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
    .output(z.array(z.uuid()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsCompletedUnresolve: t.procedure
    .input(z.object({ workspace: z.string(), job_ids: z.array(z.uuid()).max(1000) }))
    .output(z.array(z.uuid()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsUQueueCancelId: t.procedure
    .input(z.object({ workspace: z.string(), id: z.uuid(), reason: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsUQueueCancelPersistentPath: t.procedure
    .input(
      z.object({ workspace: z.string(), path: z.string(), reason: z.string().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsUQueueForceCancelId: t.procedure
    .input(z.object({ workspace: z.string(), id: z.uuid(), reason: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsQueuePositionScheduledFor: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        scheduled_for: z.int().meta({ description: 'The scheduled for timestamp in milliseconds' }),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsQueueScheduledForId: t.procedure
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .output(z.int())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsJobSignatureIdResumeId: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        resume_id: z.int(),
        approver: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsResumeUrlsIdResumeId: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        resume_id: z.int(),
        approver: z.string().exactOptional(),
        flow_level: z.boolean().exactOptional(),
      }),
    )
    .output(z.object({ approvalPage: z.string(), resume: z.string(), cancel: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsWacApprovalUrlsIdStepKey: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        step_key: z.string(),
        approver: z.string().exactOptional(),
      }),
    )
    .output(z.object({ approvalPage: z.string(), resume: z.string(), cancel: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsSlackApprovalId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsTeamsApprovalId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsUFlowResumeSuspendedJobId: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUFlowApprovalInfoJobId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUResumeIdResumeIdSignature: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        payload: z.string().exactOptional(),
        resume_id: z.int(),
        signature: z.string(),
        approver: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsUResumeIdResumeIdSignature: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        resume_id: z.int(),
        signature: z.string(),
        approver: z.string().exactOptional(),
        body: z.object({}),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsFlowUserStatesIdKey: t.procedure
    .input(z.object({ workspace: z.string(), id: z.uuid(), key: z.string() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsFlowUserStatesIdKey: t.procedure
    .input(z.object({ workspace: z.string(), id: z.uuid(), key: z.string(), body: z.any() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsFlowResumeId: t.procedure
    .input(z.object({ workspace: z.string(), id: z.uuid(), body: z.object({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUCancelIdResumeIdSignature: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        resume_id: z.int(),
        signature: z.string(),
        approver: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobsUCancelIdResumeIdSignature: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        resume_id: z.int(),
        signature: z.string(),
        approver: z.string().exactOptional(),
        body: z.object({}),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsUGetFlowIdResumeIdSignature: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        resume_id: z.int(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSchedulesCreate: t.procedure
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
        args: ScriptArgsSchema.nullable(),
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
        on_failure_extra_args: ScriptArgsSchema.nullable().exactOptional(),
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
        on_recovery_extra_args: ScriptArgsSchema.nullable().exactOptional(),
        on_success: z
          .string()
          .nullable()
          .meta({ description: 'Path to a script or flow to run after each successful execution' })
          .exactOptional(),
        on_success_extra_args: ScriptArgsSchema.nullable().exactOptional(),
        ws_error_handler_muted: z
          .boolean()
          .meta({
            description:
              "If true, the workspace-level error handler will not be triggered for this schedule's failures",
          })
          .exactOptional(),
        retry: RetrySchema.nullable().exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSchedulesUpdatePath: t.procedure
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
        args: ScriptArgsSchema.nullable(),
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
        on_failure_extra_args: ScriptArgsSchema.nullable().exactOptional(),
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
        on_recovery_extra_args: ScriptArgsSchema.nullable().exactOptional(),
        on_success: z
          .string()
          .nullable()
          .meta({ description: 'Path to a script or flow to run after each successful execution' })
          .exactOptional(),
        on_success_extra_args: ScriptArgsSchema.nullable().exactOptional(),
        ws_error_handler_muted: z
          .boolean()
          .meta({
            description:
              "If true, the workspace-level error handler will not be triggered for this schedule's failures",
          })
          .exactOptional(),
        retry: RetrySchema.nullable().exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSchedulesSetenabledPath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceSchedulesDeletePath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSchedulesGetPath: t.procedure
    .input(
      z.object({ workspace: z.string(), path: z.string(), get_draft: z.boolean().exactOptional() }),
    )
    .output(z.intersection(ScheduleSchema, UserDraftOverlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSchedulesExistsPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSchedulesList: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        args: z.string().exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.boolean().exactOptional(),
        path_start: z.string().exactOptional(),
        schedule_path: z.string().exactOptional(),
        description: z.string().exactOptional(),
        summary: z.string().exactOptional(),
        broad_filter: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(ScheduleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSchedulesListWithJobs: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
      }),
    )
    .output(z.array(ScheduleWJobsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSchedulesSetdefaulthandler: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOpenapiGenerate: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        info: OpenapiV3InfoSchema.exactOptional(),
        url: z.string().exactOptional(),
        openapi_spec_format: OpenapiSpecFormatSchema.exactOptional(),
        http_route_filters: z.array(OpenapiHttpRouteFiltersSchema).exactOptional(),
        webhook_filters: z.array(WebhookFiltersSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceOpenapiDownload: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        info: OpenapiV3InfoSchema.exactOptional(),
        url: z.string().exactOptional(),
        openapi_spec_format: OpenapiSpecFormatSchema.exactOptional(),
        http_route_filters: z.array(OpenapiHttpRouteFiltersSchema).exactOptional(),
        webhook_filters: z.array(WebhookFiltersSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHttpTriggersCreateMany: t.procedure
    .input(z.object({ workspace: z.string(), body: z.array(NewHttpTriggerSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHttpTriggersCreate: t.procedure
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
        http_method: HttpMethodSchema.meta({
          description: 'HTTP method (get, post, put, delete, patch) that triggers this endpoint',
        }),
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
        request_type: HttpRequestTypeSchema.meta({
          description:
            "How the request is handled - 'sync' waits for result, 'async' returns job ID immediately, 'sync_sse' streams results via Server-Sent Events",
        }).exactOptional(),
        authentication_method: AuthenticationMethodSchema.meta({
          description:
            "How requests are authenticated - 'none' (public), 'windmill' (Windmill token), 'api_key', 'basic_http', 'custom_script', 'signature'",
        }),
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
        error_handler_args: ScriptArgsSchema.meta({
          description: 'Arguments to pass to the error handler',
        }).exactOptional(),
        retry: RetrySchema.meta({
          description: 'Retry configuration for failed executions',
        }).exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHttpTriggersUpdatePath: t.procedure
    .input(
      z
        .looseObject({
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
          http_method: HttpMethodSchema.meta({
            description: 'HTTP method (get, post, put, delete, patch) that triggers this endpoint',
          }),
          is_async: z
            .boolean()
            .meta({ description: 'Deprecated, use request_type instead' })
            .exactOptional(),
          request_type: HttpRequestTypeSchema.meta({
            description:
              "How the request is handled - 'sync' waits for result, 'async' returns job ID immediately, 'sync_sse' streams results via Server-Sent Events",
          }).exactOptional(),
          authentication_method: AuthenticationMethodSchema.meta({
            description:
              "How requests are authenticated - 'none' (public), 'windmill' (Windmill token), 'api_key', 'basic_http', 'custom_script', 'signature'",
          }),
          is_static_website: z
            .boolean()
            .meta({
              description:
                'If true, serves static files from S3/storage instead of running a script',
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
          error_handler_args: ScriptArgsSchema.meta({
            description: 'Arguments to pass to the error handler',
          }).exactOptional(),
          retry: RetrySchema.meta({
            description: 'Retry configuration for failed executions',
          }).exactOptional(),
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
        })
        .refine((val) => ['kind'].every((key) => key in val)),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceHttpTriggersDeletePath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceHttpTriggersGetPath: t.procedure
    .input(
      z.object({ workspace: z.string(), path: z.string(), get_draft: z.boolean().exactOptional() }),
    )
    .output(z.intersection(HttpTriggerSchema, UserDraftOverlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceHttpTriggersList: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.boolean().exactOptional(),
        path_start: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(HttpTriggerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceHttpTriggersExistsPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHttpTriggersRouteExists: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        route_path: z.string(),
        http_method: HttpMethodSchema,
        trigger_path: z.string().exactOptional(),
        workspaced_route: z.boolean().exactOptional(),
      }),
    )
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHttpTriggersSetmodePath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWebsocketTriggersCreate: t.procedure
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
        url_runnable_args: ScriptArgsSchema.nullable()
          .meta({
            description: 'Arguments to pass to the script/flow that computes the WebSocket URL',
          })
          .exactOptional(),
        can_return_message: z
          .boolean()
          .meta({
            description:
              'If true, the script can return a message to send back through the WebSocket',
          }),
        can_return_error_result: z
          .boolean()
          .meta({ description: 'If true, error results are sent back through the WebSocket' }),
        heartbeat: WebsocketHeartbeatSchema.nullable()
          .meta({ description: 'Optional periodic heartbeat message configuration' })
          .exactOptional(),
        error_handler_path: z
          .string()
          .meta({
            description:
              'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
          })
          .exactOptional(),
        error_handler_args: ScriptArgsSchema.meta({
          description: 'Arguments to pass to the error handler',
        }).exactOptional(),
        retry: RetrySchema.meta({
          description: 'Retry configuration for failed executions',
        }).exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWebsocketTriggersUpdatePath: t.procedure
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
        url_runnable_args: ScriptArgsSchema.nullable()
          .meta({
            description: 'Arguments to pass to the script/flow that computes the WebSocket URL',
          })
          .exactOptional(),
        can_return_message: z
          .boolean()
          .meta({
            description:
              'If true, the script can return a message to send back through the WebSocket',
          }),
        can_return_error_result: z
          .boolean()
          .meta({ description: 'If true, error results are sent back through the WebSocket' }),
        heartbeat: WebsocketHeartbeatSchema.nullable()
          .meta({ description: 'Optional periodic heartbeat message configuration' })
          .exactOptional(),
        error_handler_path: z
          .string()
          .meta({
            description:
              'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
          })
          .exactOptional(),
        error_handler_args: ScriptArgsSchema.meta({
          description: 'Arguments to pass to the error handler',
        }).exactOptional(),
        retry: RetrySchema.meta({
          description: 'Retry configuration for failed executions',
        }).exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceWebsocketTriggersDeletePath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWebsocketTriggersGetPath: t.procedure
    .input(
      z.object({ workspace: z.string(), path: z.string(), get_draft: z.boolean().exactOptional() }),
    )
    .output(z.intersection(WebsocketTriggerSchema, UserDraftOverlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWebsocketTriggersList: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.boolean().exactOptional(),
        path_start: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(WebsocketTriggerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceWebsocketTriggersExistsPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWebsocketTriggersSetmodePath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceWebsocketTriggersTest: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        url: z.string(),
        url_runnable_args: ScriptArgsSchema.exactOptional(),
        can_return_message: z.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceKafkaTriggersCreate: t.procedure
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
        error_handler_args: ScriptArgsSchema.meta({
          description: 'Arguments to pass to the error handler',
        }).exactOptional(),
        retry: RetrySchema.meta({
          description: 'Retry configuration for failed executions',
        }).exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceKafkaTriggersUpdatePath: t.procedure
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
        error_handler_args: ScriptArgsSchema.meta({
          description: 'Arguments to pass to the error handler',
        }).exactOptional(),
        retry: RetrySchema.meta({
          description: 'Retry configuration for failed executions',
        }).exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceKafkaTriggersDeletePath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceKafkaTriggersGetPath: t.procedure
    .input(
      z.object({ workspace: z.string(), path: z.string(), get_draft: z.boolean().exactOptional() }),
    )
    .output(z.intersection(KafkaTriggerSchema, UserDraftOverlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceKafkaTriggersList: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.boolean().exactOptional(),
        path_start: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(KafkaTriggerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceKafkaTriggersExistsPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceKafkaTriggersSetmodePath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceKafkaTriggersTest: t.procedure
    .input(z.object({ workspace: z.string(), connection: z.object({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceKafkaTriggersResetOffsetsPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceKafkaTriggersCommitOffsetsPath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNatsTriggersCreate: t.procedure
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
        error_handler_args: ScriptArgsSchema.meta({
          description: 'Arguments to pass to the error handler',
        }).exactOptional(),
        retry: RetrySchema.meta({
          description: 'Retry configuration for failed executions',
        }).exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNatsTriggersUpdatePath: t.procedure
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
        error_handler_args: ScriptArgsSchema.meta({
          description: 'Arguments to pass to the error handler',
        }).exactOptional(),
        retry: RetrySchema.meta({
          description: 'Retry configuration for failed executions',
        }).exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceNatsTriggersDeletePath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNatsTriggersGetPath: t.procedure
    .input(
      z.object({ workspace: z.string(), path: z.string(), get_draft: z.boolean().exactOptional() }),
    )
    .output(z.intersection(NatsTriggerSchema, UserDraftOverlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNatsTriggersList: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.boolean().exactOptional(),
        path_start: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(NatsTriggerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNatsTriggersExistsPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNatsTriggersSetmodePath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNatsTriggersTest: t.procedure
    .input(z.object({ workspace: z.string(), connection: z.object({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSqsTriggersCreate: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        queue_url: z
          .string()
          .meta({ description: 'The full URL of the AWS SQS queue to poll for messages' }),
        aws_auth_resource_type: AwsAuthResourceTypeSchema.meta({
          description:
            "Authentication type - 'credentials' for access key/secret, 'oidc' for OpenID Connect",
        }),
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
        error_handler_args: ScriptArgsSchema.meta({
          description: 'Arguments to pass to the error handler',
        }).exactOptional(),
        retry: RetrySchema.meta({
          description: 'Retry configuration for failed executions',
        }).exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSqsTriggersUpdatePath: t.procedure
    .input(
      z
        .looseObject({
          workspace: z.string(),
          path: z.string(),
          queue_url: z
            .string()
            .meta({ description: 'The full URL of the AWS SQS queue to poll for messages' }),
          aws_auth_resource_type: AwsAuthResourceTypeSchema.meta({
            description:
              "Authentication type - 'credentials' for access key/secret, 'oidc' for OpenID Connect",
          }),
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
          error_handler_args: ScriptArgsSchema.meta({
            description: 'Arguments to pass to the error handler',
          }).exactOptional(),
          retry: RetrySchema.meta({
            description: 'Retry configuration for failed executions',
          }).exactOptional(),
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
        })
        .refine((val) => ['enabled'].every((key) => key in val)),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceSqsTriggersDeletePath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSqsTriggersGetPath: t.procedure
    .input(
      z.object({ workspace: z.string(), path: z.string(), get_draft: z.boolean().exactOptional() }),
    )
    .output(z.intersection(SqsTriggerSchema, UserDraftOverlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSqsTriggersList: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.boolean().exactOptional(),
        path_start: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(SqsTriggerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceSqsTriggersExistsPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSqsTriggersSetmodePath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceSqsTriggersTest: t.procedure
    .input(z.object({ workspace: z.string(), connection: z.object({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersIntegrationsList: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.array(WorkspaceIntegrationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersIntegrationsWorkspaceApps: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.array(NativeServiceNameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersIntegrationsServiceNameRequiredScopes: t.procedure
    .input(z.object({ workspace: z.string(), service_name: NativeServiceNameSchema }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersIntegrationsServiceNameExists: t.procedure
    .input(z.object({ workspace: z.string(), service_name: NativeServiceNameSchema }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNativeTriggersIntegrationsServiceNameCreate: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNativeTriggersIntegrationsServiceNameGenerateConnectUrl: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        service_name: NativeServiceNameSchema,
        scopes: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersIntegrationsServiceNameInstanceSharingAvailable: t.procedure
    .input(z.object({ workspace: z.string(), service_name: NativeServiceNameSchema }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersIntegrationsServiceNameConnections: t.procedure
    .input(z.object({ workspace: z.string(), service_name: NativeServiceNameSchema }))
    .output(z.array(NativeTriggerConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceNativeTriggersIntegrationsServiceNameConnectionsDelete: t.procedure
    .input(
      z.object({ workspace: z.string(), service_name: NativeServiceNameSchema, path: z.string() }),
    )
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNativeTriggersIntegrationsServiceNameWorkspaceConnection: t.procedure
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
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceNativeTriggersIntegrationsServiceNameDelete: t.procedure
    .input(z.object({ workspace: z.string(), service_name: NativeServiceNameSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNativeTriggersIntegrationsServiceNameCallback: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        service_name: NativeServiceNameSchema,
        code: z.string(),
        state: z.string(),
      }),
    )
    .output(TokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNativeTriggersServiceNameCreate: t.procedure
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
    .output(CreateTriggerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNativeTriggersServiceNameUpdateExternalId: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersServiceNameGetExternalId: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        service_name: NativeServiceNameSchema,
        external_id: z.string(),
      }),
    )
    .output(NativeTriggerWithExternalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceNativeTriggersServiceNameDeleteExternalId: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        service_name: NativeServiceNameSchema,
        external_id: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNativeTriggersServiceNameSetenabledExternalId: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        service_name: NativeServiceNameSchema,
        external_id: z.string(),
        enabled: z.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersServiceNameList: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        service_name: NativeServiceNameSchema,
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.boolean().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(NativeTriggerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersServiceNameExistsExternalId: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        service_name: NativeServiceNameSchema,
        external_id: z.string(),
      }),
    )
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceNativeTriggersServiceNameSync: t.procedure
    .input(z.object({ workspace: z.string(), service_name: NativeServiceNameSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersNextcloudEvents: t.procedure
    .input(z.object({ workspace: z.string(), connection_path: z.string().exactOptional() }))
    .output(z.array(NextCloudEventTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersGoogleCalendars: t.procedure
    .input(z.object({ workspace: z.string(), connection_path: z.string().exactOptional() }))
    .output(z.array(GoogleCalendarEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersGoogleDriveFiles: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        connection_path: z.string().exactOptional(),
        q: z.string().exactOptional(),
        parent_id: z.string().exactOptional(),
        page_token: z.string().exactOptional(),
        shared_with_me: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(GoogleDriveFilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersGoogleDriveSharedDrives: t.procedure
    .input(z.object({ workspace: z.string(), connection_path: z.string().exactOptional() }))
    .output(z.array(SharedDriveEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceNativeTriggersGithubRepos: t.procedure
    .input(z.object({ workspace: z.string(), connection_path: z.string().exactOptional() }))
    .output(z.array(GithubRepoEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceMqttTriggersCreate: t.procedure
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
        v3_config: MqttV3ConfigSchema.nullable()
          .meta({ description: 'MQTT v3 specific configuration (clean_session)' })
          .exactOptional(),
        v5_config: MqttV5ConfigSchema.nullable()
          .meta({
            description:
              'MQTT v5 specific configuration (clean_start, topic_alias_maximum, session_expiry_interval)',
          })
          .exactOptional(),
        client_version: MqttClientVersionSchema.nullable()
          .meta({ description: "MQTT protocol version ('v3' or 'v5')" })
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
        error_handler_args: ScriptArgsSchema.meta({
          description: 'Arguments to pass to the error handler',
        }).exactOptional(),
        retry: RetrySchema.meta({
          description: 'Retry configuration for failed executions',
        }).exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceMqttTriggersUpdatePath: t.procedure
    .input(
      z
        .looseObject({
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
              description:
                'Array of MQTT topics to subscribe to, each with topic name and QoS level',
            }),
          client_id: z
            .string()
            .nullable()
            .meta({ description: 'MQTT client ID for this connection' })
            .exactOptional(),
          v3_config: MqttV3ConfigSchema.nullable()
            .meta({ description: 'MQTT v3 specific configuration (clean_session)' })
            .exactOptional(),
          v5_config: MqttV5ConfigSchema.nullable()
            .meta({
              description:
                'MQTT v5 specific configuration (clean_start, topic_alias_maximum, session_expiry_interval)',
            })
            .exactOptional(),
          client_version: MqttClientVersionSchema.nullable()
            .meta({ description: "MQTT protocol version ('v3' or 'v5')" })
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
          error_handler_args: ScriptArgsSchema.meta({
            description: 'Arguments to pass to the error handler',
          }).exactOptional(),
          retry: RetrySchema.meta({
            description: 'Retry configuration for failed executions',
          }).exactOptional(),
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
        })
        .refine((val) => ['enabled'].every((key) => key in val)),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceMqttTriggersDeletePath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceMqttTriggersGetPath: t.procedure
    .input(
      z.object({ workspace: z.string(), path: z.string(), get_draft: z.boolean().exactOptional() }),
    )
    .output(z.intersection(MqttTriggerSchema, UserDraftOverlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceMqttTriggersList: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.boolean().exactOptional(),
        path_start: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(MqttTriggerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceMqttTriggersExistsPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceMqttTriggersSetmodePath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceMqttTriggersTest: t.procedure
    .input(z.object({ workspace: z.string(), connection: z.object({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAmqpTriggersCreate: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        amqp_resource_path: z
          .string()
          .meta({
            description: 'Path to the AMQP resource containing broker connection configuration',
          }),
        queue_name: z.string().meta({ description: 'Name of the queue to consume messages from' }),
        exchange: AmqpExchangeSchema.nullable()
          .meta({ description: 'Optional exchange binding for the consumed queue' })
          .exactOptional(),
        options: AmqpOptionsSchema.nullable()
          .meta({ description: 'Optional consumer options (queue declaration, prefetch)' })
          .exactOptional(),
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
        error_handler_args: ScriptArgsSchema.meta({
          description: 'Arguments to pass to the error handler',
        }).exactOptional(),
        retry: RetrySchema.meta({
          description: 'Retry configuration for failed executions',
        }).exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAmqpTriggersUpdatePath: t.procedure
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
        exchange: AmqpExchangeSchema.nullable()
          .meta({ description: 'Optional exchange binding for the consumed queue' })
          .exactOptional(),
        options: AmqpOptionsSchema.nullable()
          .meta({ description: 'Optional consumer options (queue declaration, prefetch)' })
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
        error_handler_args: ScriptArgsSchema.meta({
          description: 'Arguments to pass to the error handler',
        }).exactOptional(),
        retry: RetrySchema.meta({
          description: 'Retry configuration for failed executions',
        }).exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceAmqpTriggersDeletePath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAmqpTriggersGetPath: t.procedure
    .input(
      z.object({ workspace: z.string(), path: z.string(), get_draft: z.boolean().exactOptional() }),
    )
    .output(z.intersection(AmqpTriggerSchema, UserDraftOverlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAmqpTriggersList: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.boolean().exactOptional(),
        path_start: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(AmqpTriggerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAmqpTriggersExistsPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAmqpTriggersSetmodePath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAmqpTriggersTest: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        amqp_resource_path: z
          .string()
          .meta({
            description: 'Path to the AMQP resource containing broker connection configuration',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGcpTriggersCreate: t.procedure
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
        delivery_config: PushConfigSchema.nullable().exactOptional(),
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
        error_handler_args: ScriptArgsSchema.meta({
          description: 'Arguments to pass to the error handler.',
        }).exactOptional(),
        retry: RetrySchema.meta({
          description: 'Retry configuration for failed executions.',
        }).exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGcpTriggersUpdatePath: t.procedure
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
        delivery_config: PushConfigSchema.nullable().exactOptional(),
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
        error_handler_args: ScriptArgsSchema.meta({
          description: 'Arguments to pass to the error handler.',
        }).exactOptional(),
        retry: RetrySchema.meta({
          description: 'Retry configuration for failed executions.',
        }).exactOptional(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceGcpTriggersDeletePath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGcpTriggersGetPath: t.procedure
    .input(
      z.object({ workspace: z.string(), path: z.string(), get_draft: z.boolean().exactOptional() }),
    )
    .output(z.intersection(GcpTriggerSchema, UserDraftOverlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGcpTriggersList: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.boolean().exactOptional(),
        path_start: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(GcpTriggerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGcpTriggersExistsPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGcpTriggersSetmodePath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGcpTriggersTest: t.procedure
    .input(z.object({ workspace: z.string(), connection: z.object({}) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceGcpTriggersSubscriptionsDeletePath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        subscription_id: z.string(),
        project_id: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceGcpTriggersSubscriptionsDelete: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        subscription_id: z.string(),
        project_id: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGcpTriggersTopicsListPath: t.procedure
    .input(
      z.object({ workspace: z.string(), path: z.string(), project_id: z.string().exactOptional() }),
    )
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGcpTriggersTopicsList: t.procedure
    .input(z.object({ workspace: z.string(), project_id: z.string().exactOptional() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGcpTriggersSubscriptionsListPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        topic_id: z.string(),
        project_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGcpTriggersSubscriptionsList: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        topic_id: z.string(),
        project_id: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.string()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAzureTriggersCreate: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAzureTriggersUpdatePath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceAzureTriggersDeletePath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAzureTriggersGetPath: t.procedure
    .input(
      z.object({ workspace: z.string(), path: z.string(), get_draft: z.boolean().exactOptional() }),
    )
    .output(z.intersection(AzureTriggerSchema, UserDraftOverlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAzureTriggersList: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.boolean().exactOptional(),
        path_start: z.string().exactOptional(),
        include_draft_only: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(AzureTriggerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAzureTriggersExistsPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAzureTriggersSetmodePath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAzureTriggersTest: t.procedure
    .input(z.object({ workspace: z.string(), azure_resource_path: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAzureTriggersNamespacesTopicsListPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string(), scope_resource_id: z.string() }))
    .output(z.array(z.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAzureTriggersNamespacesSubscriptionsListPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        scope_resource_id: z.string(),
        topic_name: z.string(),
      }),
    )
    .output(z.array(z.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceAzureTriggersSubscriptionsDeletePath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        azure_mode: AzureModeSchema,
        scope_resource_id: z.string(),
        topic_name: z.string().nullable().exactOptional(),
        subscription_name: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAzureTriggersNamespacesListPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.array(AzureArmResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAzureTriggersBasicTopicsListPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.array(AzureArmResourceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersPostgresVersionPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersIsValidPostgresConfigurationPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspacePostgresTriggersCreateTemplateScript: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        postgres_resource_path: z.string(),
        relations: z.array(RelationsSchema),
        language: LanguageSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersGetTemplateScriptId: t.procedure
    .input(z.object({ workspace: z.string(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersSlotListPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.array(SlotListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspacePostgresTriggersSlotCreatePath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string(), name: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspacePostgresTriggersSlotDeletePath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string(), name: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersPublicationListPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersPublicationGetPublicationPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string(), publication: z.string() }))
    .output(PublicationDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspacePostgresTriggersPublicationCreatePublicationPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        publication: z.string(),
        table_to_track: z.array(RelationsSchema).exactOptional(),
        transaction_to_track: z.array(z.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspacePostgresTriggersPublicationUpdatePublicationPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        publication: z.string(),
        table_to_track: z.array(RelationsSchema).exactOptional(),
        transaction_to_track: z.array(z.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspacePostgresTriggersPublicationDeletePublicationPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string(), publication: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspacePostgresTriggersCreate: t.procedure
    .input(
      z
        .looseObject({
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
              description:
                'Path to the script or flow to execute when database changes are detected',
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
          publication: PublicationDataSchema.meta({
            description: 'Configuration for creating/managing the publication (tables, operations)',
          }).exactOptional(),
          error_handler_path: z
            .string()
            .meta({
              description:
                'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
            })
            .exactOptional(),
          error_handler_args: ScriptArgsSchema.meta({
            description: 'Arguments to pass to the error handler',
          }).exactOptional(),
          retry: RetrySchema.meta({
            description: 'Retry configuration for failed executions',
          }).exactOptional(),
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
        })
        .refine((val) => ['enabled'].every((key) => key in val)),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspacePostgresTriggersUpdatePath: t.procedure
    .input(
      z
        .looseObject({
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
              description:
                'Path to the script or flow to execute when database changes are detected',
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
          publication: PublicationDataSchema.meta({
            description: 'Configuration for creating/managing the publication (tables, operations)',
          }).exactOptional(),
          error_handler_path: z
            .string()
            .meta({
              description:
                'Path to a script to run when the triggered job fails. A bare path, without the script/ or flow/ prefix a schedule error handler takes; it cannot be a flow.',
            })
            .exactOptional(),
          error_handler_args: ScriptArgsSchema.meta({
            description: 'Arguments to pass to the error handler',
          }).exactOptional(),
          retry: RetrySchema.meta({
            description: 'Retry configuration for failed executions',
          }).exactOptional(),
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
        })
        .refine((val) => ['enabled'].every((key) => key in val)),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspacePostgresTriggersDeletePath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersGetPath: t.procedure
    .input(
      z.object({ workspace: z.string(), path: z.string(), get_draft: z.boolean().exactOptional() }),
    )
    .output(z.intersection(PostgresTriggerSchema, UserDraftOverlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersList: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.boolean().exactOptional(),
        path_start: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(PostgresTriggerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspacePostgresTriggersExistsPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspacePostgresTriggersSetmodePath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspacePostgresTriggersTest: t.procedure
    .input(z.object({ workspace: z.string(), database: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceEmailTriggersCreate: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceEmailTriggersUpdatePath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceEmailTriggersDeletePath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceEmailTriggersGetPath: t.procedure
    .input(
      z.object({ workspace: z.string(), path: z.string(), get_draft: z.boolean().exactOptional() }),
    )
    .output(z.intersection(EmailTriggerSchema, UserDraftOverlaySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceEmailTriggersList: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        path: z.string().exactOptional(),
        is_flow: z.boolean().exactOptional(),
        path_start: z.string().exactOptional(),
        label: z.string().exactOptional(),
        include_draft_only: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(EmailTriggerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceEmailTriggersExistsPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceEmailTriggersLocalPartExists: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        local_part: z.string(),
        workspaced_local_part: z.boolean().exactOptional(),
        trigger_path: z.string().exactOptional(),
      }),
    )
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceEmailTriggersSetmodePath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGroupsList: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
      }),
    )
    .output(z.array(GroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGroupsListnames: t.procedure
    .input(z.object({ workspace: z.string(), only_member_of: z.boolean().exactOptional() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGroupsCreate: t.procedure
    .input(
      z.object({ workspace: z.string(), name: z.string(), summary: z.string().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGroupsUpdateName: t.procedure
    .input(
      z.object({ workspace: z.string(), name: z.string(), summary: z.string().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceGroupsDeleteName: t.procedure
    .input(z.object({ workspace: z.string(), name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGroupsGetName: t.procedure
    .input(z.object({ workspace: z.string(), name: z.string() }))
    .output(GroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGroupsAdduserName: t.procedure
    .input(
      z.object({ workspace: z.string(), name: z.string(), username: z.string().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceGroupsRemoveuserName: t.procedure
    .input(
      z.object({ workspace: z.string(), name: z.string(), username: z.string().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceGroupsHistoryGetName: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        name: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceTriggersHistoryList: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        trigger_kind: z.string().exactOptional(),
        path: z.string().exactOptional(),
      }),
    )
    .output(z.array(TriggerHistoryEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFoldersList: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
      }),
    )
    .output(z.array(FolderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFoldersListnames: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        only_member_of: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFoldersCreate: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFoldersUpdateName: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceFoldersDeleteName: t.procedure
    .input(z.object({ workspace: z.string(), name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFoldersGetName: t.procedure
    .input(z.object({ workspace: z.string(), name: z.string() }))
    .output(FolderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFoldersExistsName: t.procedure
    .input(z.object({ workspace: z.string(), name: z.string() }))
    .output(z.boolean())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFoldersGetusageName: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFoldersAddownerName: t.procedure
    .input(z.object({ workspace: z.string(), name: z.string(), owner: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFoldersRemoveownerName: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        name: z.string(),
        owner: z.string(),
        write: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceFoldersHistoryGetName: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        name: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAccessGet: t.procedure
    .input(z.object({ workspace: z.string(), principal: z.string() }))
    .output(PrincipalAccessSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAclsGetKindPath: t.procedure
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
    .output(z.record(z.string(), z.boolean()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAclsAddKindPath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAclsRemoveKindPath: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceCaptureSetConfig: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        trigger_kind: CaptureTriggerKindSchema,
        path: z.string(),
        is_flow: z.boolean(),
        trigger_config: z.object({}).exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceCapturePingConfigTriggerKindRunnableKindPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        trigger_kind: CaptureTriggerKindSchema,
        runnable_kind: z.enum(['script', 'flow']),
        path: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceCaptureGetConfigsRunnableKindPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        runnable_kind: z.enum(['script', 'flow']),
        path: z.string(),
      }),
    )
    .output(z.array(CaptureConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceCaptureListRunnableKindPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        runnable_kind: z.enum(['script', 'flow']),
        path: z.string(),
        trigger_kind: CaptureTriggerKindSchema.exactOptional(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
      }),
    )
    .output(z.array(CaptureSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceCaptureMoveRunnableKindPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        runnable_kind: z.enum(['script', 'flow']),
        path: z.string(),
        new_path: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceCaptureId: t.procedure
    .input(z.object({ workspace: z.string(), id: z.int() }))
    .output(CaptureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceCaptureId: t.procedure
    .input(z.object({ workspace: z.string(), id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFavoritesStar: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string().exactOptional(),
        favorite_kind: z
          .enum(['flow', 'app', 'script', 'raw_app', 'asset', 'agent'])
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceFavoritesUnstar: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string().exactOptional(),
        favorite_kind: z
          .enum(['flow', 'app', 'script', 'raw_app', 'asset', 'agent'])
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceInputsHistory: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        runnable_id: z.string().exactOptional(),
        runnable_type: RunnableTypeSchema.exactOptional(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        args: z.string().exactOptional(),
        include_preview: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(InputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceInputsJobOrInputIdArgs: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        jobOrInputId: z.string(),
        input: z.boolean().exactOptional(),
        allow_large: z.boolean().exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceInputsList: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        runnable_id: z.string().exactOptional(),
        runnable_type: RunnableTypeSchema.exactOptional(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
      }),
    )
    .output(z.array(InputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceInputsCreate: t.procedure
    .input(
      z
        .looseObject({
          workspace: z.string(),
          runnable_id: z.string().exactOptional(),
          runnable_type: RunnableTypeSchema.exactOptional(),
          name: z.string(),
          args: z.object({}),
        })
        .refine((val) => ['created_by'].every((key) => key in val)),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceInputsUpdate: t.procedure
    .input(
      z.object({ workspace: z.string(), id: z.string(), name: z.string(), is_public: z.boolean() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceInputsDeleteInput: t.procedure
    .input(z.object({ workspace: z.string(), input: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobHelpersDuckdbConnectionSettings: t.procedure
    .input(z.object({ workspace: z.string(), s3_resource: S3ResourceSchema.exactOptional() }))
    .output(z.object({ connection_settings_str: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobHelpersV2DuckdbConnectionSettings: t.procedure
    .input(z.object({ workspace: z.string(), s3_resource_path: z.string().exactOptional() }))
    .output(
      z.object({
        connection_settings_str: z.string(),
        azure_container_path: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobHelpersPolarsConnectionSettings: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobHelpersV2PolarsConnectionSettings: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobHelpersV2S3ResourceInfo: t.procedure
    .input(z.object({ workspace: z.string(), s3_resource_path: z.string().exactOptional() }))
    .output(S3ResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersV2S3ProxyBucket: t.procedure
    .input(z.object({ workspace: z.string(), storage: z.string().exactOptional() }))
    .output(z.object({ bucket: z.string().nullable().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersTestConnection: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        storage: z.string().exactOptional(),
        s3_resource_path: z.string().exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersStorageUsage: t.procedure
    .input(z.object({ workspace: z.string(), refresh: z.boolean().exactOptional() }))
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersListStoredFiles: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        max_keys: z.int(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersListStoredFilesPaged: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        prefix: z.string().exactOptional(),
        max_keys: z.int().min(1).max(1000).default(100).exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersLoadFileMetadata: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        file_key: z.string(),
        storage: z.string().exactOptional(),
        s3_resource_path: z.string().exactOptional(),
      }),
    )
    .output(WindmillFileMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersLoadFilePreview: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        file_key: z.string(),
        file_size_in_bytes: z.int().exactOptional(),
        file_mime_type: z.string().exactOptional(),
        csv_separator: z.string().exactOptional(),
        csv_has_header: z.boolean().exactOptional(),
        read_bytes_from: z.int().exactOptional(),
        read_bytes_length: z.int().exactOptional(),
        storage: z.string().exactOptional(),
        s3_resource_path: z.string().exactOptional(),
      }),
    )
    .output(WindmillFilePreviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersListGitRepoFiles: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        max_keys: z.int(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersLoadGitRepoFilePreview: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        file_key: z
          .string()
          .meta({ description: 'Must follow format gitrepos/{workspace_id}/{resource_path}/...' }),
        file_size_in_bytes: z.int().exactOptional(),
        file_mime_type: z.string().exactOptional(),
        csv_separator: z.string().exactOptional(),
        csv_has_header: z.boolean().exactOptional(),
        read_bytes_from: z.int().exactOptional(),
        read_bytes_length: z.int().exactOptional(),
        storage: z.string().exactOptional(),
      }),
    )
    .output(WindmillFilePreviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersLoadGitRepoFileMetadata: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        file_key: z
          .string()
          .meta({ description: 'Must follow format gitrepos/{workspace_id}/{resource_path}/...' }),
        storage: z.string().exactOptional(),
      }),
    )
    .output(WindmillFileMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersCheckS3FolderExists: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersLoadParquetPreviewPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        offset: z.number().exactOptional(),
        limit: z.number().exactOptional(),
        sort_col: z.string().exactOptional(),
        sort_desc: z.boolean().exactOptional(),
        search_col: z.string().exactOptional(),
        search_term: z.string().exactOptional(),
        storage: z.string().exactOptional(),
        s3_resource_path: z.string().exactOptional(),
        filters: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersLoadTableCountPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        search_col: z.string().exactOptional(),
        search_term: z.string().exactOptional(),
        storage: z.string().exactOptional(),
        s3_resource_path: z.string().exactOptional(),
        csv_separator: z.string().exactOptional(),
        csv_has_header: z.boolean().exactOptional(),
        filters: z.string().exactOptional(),
      }),
    )
    .output(z.object({ count: z.number().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersLoadCsvPreviewPath: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        path: z.string(),
        offset: z.number().exactOptional(),
        limit: z.number().exactOptional(),
        sort_col: z.string().exactOptional(),
        sort_desc: z.boolean().exactOptional(),
        search_col: z.string().exactOptional(),
        search_term: z.string().exactOptional(),
        storage: z.string().exactOptional(),
        s3_resource_path: z.string().exactOptional(),
        csv_separator: z.string().exactOptional(),
        csv_has_header: z.boolean().exactOptional(),
        filters: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceJobHelpersDeleteS3File: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        file_key: z.string(),
        storage: z.string().exactOptional(),
        s3_resource_path: z.string().exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersMoveS3File: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        src_file_key: z.string(),
        dest_file_key: z.string(),
        storage: z.string().exactOptional(),
        s3_resource_path: z.string().exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobHelpersUploadS3File: t.procedure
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
    .output(z.object({ file_key: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobHelpersUploadGitRepoFileToInstanceStorage: t.procedure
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
    .output(z.object({ file_key: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersDownloadS3File: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        file_key: z.string(),
        s3_resource_path: z.string().exactOptional(),
        resource_type: z.string().exactOptional(),
        storage: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobHelpersDownloadS3ParquetFileAsCsv: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        file_key: z.string(),
        s3_resource_path: z.string().exactOptional(),
        resource_type: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobMetricsGetId: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceJobMetricsSetProgressId: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        percent: z.int().exactOptional(),
        flow_job_id: z.uuid().exactOptional(),
      }),
    )
    .output(z.any())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobMetricsGetProgressId: t.procedure
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .output(z.int())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceConcurrencyGroupsListJobs: t.procedure
    .input(
      z.object({
        concurrency_key: z.string().exactOptional(),
        row_limit: z.number().exactOptional(),
        workspace: z.string(),
        created_by: z.string().exactOptional(),
        label: z.string().exactOptional(),
        parent_job: z.uuid().exactOptional(),
        script_path_exact: z.string().exactOptional(),
        script_path_start: z.string().exactOptional(),
        schedule_path: z.string().exactOptional(),
        script_hash: z.string().exactOptional(),
        started_before: z.iso.datetime({ offset: true }).exactOptional(),
        started_after: z.iso.datetime({ offset: true }).exactOptional(),
        running: z.boolean().exactOptional(),
        scheduled_for_before_now: z.boolean().exactOptional(),
        completed_before: z.iso.datetime({ offset: true }).exactOptional(),
        completed_after: z.iso.datetime({ offset: true }).exactOptional(),
        created_before_queue: z.iso.datetime({ offset: true }).exactOptional(),
        created_after_queue: z.iso.datetime({ offset: true }).exactOptional(),
        job_kinds: z.string().exactOptional(),
        args: z.string().exactOptional(),
        tag: z.string().exactOptional(),
        result: z.string().exactOptional(),
        allow_wildcards: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        trigger_kind: z.string().exactOptional(),
        is_skipped: z.boolean().exactOptional(),
        resolved: z.boolean().exactOptional(),
        is_flow_step: z.boolean().exactOptional(),
        has_null_parent: z.boolean().exactOptional(),
        success: z.boolean().exactOptional(),
        status: z.enum(['success', 'failure', 'canceled', 'skipped']).exactOptional(),
        all_workspaces: z.boolean().exactOptional(),
        is_not_schedule: z.boolean().exactOptional(),
      }),
    )
    .output(ExtendedJobsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsList: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        per_page: z.int().min(1).max(1000).default(50).exactOptional(),
        cursor_created_at: z.iso.datetime({ offset: true }).exactOptional(),
        cursor_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceAssetsListByUsages: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsListFavorites: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.array(z.object({ path: z.string().meta({ description: 'The asset path' }) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsGraph: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        asset_kinds: z.string().exactOptional(),
        folder: z.string().exactOptional(),
        dbt_script_hash: z.string().exactOptional(),
      }),
    )
    .output(AssetGraphSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsColumnLineage: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        asset_path: z.array(z.string()).min(1).max(1000),
        dbt_script_hash: z.string().exactOptional(),
      }),
    )
    .output(DbtColumnLineageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsMacros: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsPipelines: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsPartitions: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.array(MaterializedPartitionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsDbtResumableId: t.procedure
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .output(z.uuid().nullable())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsDbtResumableScriptPPath: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.uuid().nullable())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsDbtGraphId: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        asset_kinds: z.string().exactOptional(),
        folder: z.string().exactOptional(),
        dbt_script_hash: z.string().exactOptional(),
      }),
    )
    .output(AssetGraphSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsDbtColumnLineageId: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        id: z.uuid(),
        asset_path: z.array(z.string()).min(1).max(1000),
      }),
    )
    .output(DbtColumnLineageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRunProgressId: t.procedure
    .input(z.object({ workspace: z.string(), id: z.uuid() }))
    .output(z.array(AssetProgressSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceJobsRunAssetsId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsPartitionsInRange: t.procedure
    .input(
      z.object({ workspace: z.string(), path: z.string(), from: z.iso.date(), to: z.iso.date() }),
    )
    .output(PartitionsInRangeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceAssetsAssetSchemas: t.procedure
    .input(z.object({ workspace: z.string(), path: z.string() }))
    .output(z.array(AssetSchemaVersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceVolumesList: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.array(VolumeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceVolumesStorage: t.procedure
    .input(z.object({ workspace: z.string() }))
    .output(z.string().nullable())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceVolumesCreate: t.procedure
    .input(z.object({ workspace: z.string(), name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWWorkspaceVolumesDeleteName: t.procedure
    .input(z.object({ workspace: z.string(), name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubPublishDraft: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        folder: z.string(),
        slug: HubProjectSlugSchema,
        name: z.string(),
        summary: z.string(),
        readme: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubScripts: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubFlows: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubApps: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubRawApps: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubRawAppsIdRecording: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        folder: z.string(),
        recording: z.object({}).exactOptional(),
        project_slug: HubProjectSlugSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubScriptsAskIdRecording: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        ask_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        folder: z.string(),
        recording: z.object({}).exactOptional(),
        project_slug: HubProjectSlugSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubFlowsFlowIdRecording: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        flow_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        folder: z.string(),
        recording: z.object({}).exactOptional(),
        project_slug: HubProjectSlugSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubProjectsSlugPipelineRecording: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        slug: HubProjectSlugSchema,
        folder: z.string(),
        recording: z.object({}).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubResourceTypes: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        folder: z.string(),
        name: z.string(),
        schema: z.object({}).exactOptional(),
        description: z.string().exactOptional(),
        project_slug: HubProjectSlugSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubResources: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        folder: z.string(),
        resources: z.array(PublishResourceBodySchema),
        project_slug: HubProjectSlugSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubTriggers: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        folder: z.string(),
        triggers: z.array(PublishTriggerBodySchema),
        project_slug: HubProjectSlugSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubMigrations: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        folder: z.string(),
        migrations: z.array(PublishMigrationBodySchema),
        project_slug: HubProjectSlugSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceHubProjectsSlugExport: t.procedure
    .input(
      z.object({
        workspace: z.string(),
        slug: z
          .string()
          .regex(/^[a-z0-9][a-z0-9-]*[a-z0-9]$/)
          .min(3)
          .max(50),
        folder: z.string().exactOptional(),
        version: z.int().min(1).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubProjectsSlugLogo: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubProjectsSlugSubmit: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubProjectsSlugWithdraw: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWWorkspaceHubProjectsSlugDiscardUpdate: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWWorkspaceHubProjects: t.procedure.input(z.object({ workspace: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWWorkspaceHubProject: t.procedure
    .input(z.object({ workspace: z.string(), folder: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

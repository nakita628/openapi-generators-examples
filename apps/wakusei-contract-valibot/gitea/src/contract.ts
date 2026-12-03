import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AccessTokenSchema,
  ActionArtifactSchema,
  ActionArtifactsResponseSchema,
  ActionRunnerSchema,
  ActionRunnersResponseSchema,
  ActionTaskResponseSchema,
  ActionVariableSchema,
  ActionWorkflowJobSchema,
  ActionWorkflowJobsResponseSchema,
  ActionWorkflowResponseSchema,
  ActionWorkflowRunSchema,
  ActionWorkflowRunsResponseSchema,
  ActionWorkflowSchema,
  ActivitySchema,
  AnnotatedTagSchema,
  AttachmentSchema,
  BadgeSchema,
  BranchProtectionMergeQueueOptionSchema,
  BranchProtectionSchema,
  BranchSchema,
  ChangeFileOperationSchema,
  ChangedFileSchema,
  CodeSearchResultsSchema,
  CombinedStatusSchema,
  CommentSchema,
  CommitDateOptionsSchema,
  CommitSchema,
  CommitStatusSchema,
  CommitStatusStateSchema,
  CompareSchema,
  ContentsExtResponseSchema,
  ContentsResponseSchema,
  CreateEmailOptionSchema,
  CreateGPGKeyOptionSchema,
  CreateHookOptionConfigSchema,
  CreateHookOptionSchema,
  CreateKeyOptionSchema,
  CreateOAuth2ApplicationOptionsSchema,
  CreateOrgOptionSchema,
  CreateProjectOptionSchema,
  CreatePullReviewCommentSchema,
  CreateRepoOptionSchema,
  CreateUserOptionSchema,
  CronSchema,
  CurrentAccessTokenSchema,
  DeleteEmailOptionSchema,
  DeployKeySchema,
  EmailSchema,
  ExternalTrackerSchema,
  ExternalWikiSchema,
  FileDeleteResponseSchema,
  FileResponseSchema,
  FilesResponseSchema,
  GPGKeySchema,
  GeneralAPISettingsSchema,
  GeneralAttachmentSettingsSchema,
  GeneralRepoSettingsSchema,
  GeneralUISettingsSchema,
  GitBlobResponseSchema,
  GitHookSchema,
  GitTreeResponseSchema,
  GitignoreTemplateInfoSchema,
  HookDeliverySchema,
  HookSchema,
  IdentitySchema,
  InternalTrackerSchema,
  IssueConfigSchema,
  IssueConfigValidationSchema,
  IssueDeadlineSchema,
  IssueSchema,
  IssueTemplateSchema,
  LabelSchema,
  LabelTemplateSchema,
  LicenseTemplateInfoSchema,
  LicensesTemplateListEntrySchema,
  MakeLatestSchema,
  MarkdownOptionSchema,
  MarkupOptionSchema,
  MergeQueueEntrySchema,
  MergeUpstreamResponseSchema,
  MigrateRepoOptionsSchema,
  MilestoneSchema,
  NewIssuePinsAllowedSchema,
  NoteSchema,
  NotificationCountSchema,
  NotificationThreadSchema,
  OAuth2ApplicationSchema,
  ObjectFormatNameSchema,
  OrganizationPermissionsSchema,
  OrganizationSchema,
  PackageFileSchema,
  PackageSchema,
  ProjectColumnSchema,
  ProjectSchema,
  ProjectWorkflowActionsSchema,
  ProjectWorkflowFiltersSchema,
  ProjectWorkflowSchema,
  PublicKeySchema,
  PullRequestSchema,
  PullReviewCommentSchema,
  PullReviewSchema,
  PushMirrorSchema,
  ReactionSchema,
  ReferenceSchema,
  ReleaseSchema,
  RepoCollaboratorPermissionSchema,
  RepoWritePermissionSchema,
  RepositorySchema,
  ReviewStateTypeSchema,
  RunDetailsSchema,
  SearchResultsSchema,
  SecretSchema,
  ServerVersionSchema,
  StateTypeSchema,
  StopWatchSchema,
  TagProtectionSchema,
  TagSchema,
  TeamSchema,
  TeamVisibilitySchema,
  TimelineCommentSchema,
  TopicListResponseSchema,
  TopicNameSchema,
  TrackedTimeSchema,
  UpdateUserAvatarOptionSchema,
  UserHeatmapDataSchema,
  UserSchema,
  UserSettingsOptionsSchema,
  UserSettingsSchema,
  UserTypeStringSchema,
  VisibilityStringSchema,
  WatchInfoSchema,
  WikiCommitListSchema,
  WikiPageMetaDataSchema,
  WikiPageSchema,
} from './components'

export const contract = {
  getAdminActionsJobs: oc
    .route({
      method: 'GET',
      path: '/admin/actions/jobs',
      tags: ['admin'],
      summary: 'Lists all jobs',
      successDescription: 'WorkflowJobsList',
    })
    .input(
      v.object({
        status: v.optional(v.string()),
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
        sort: v.optional(v.string()),
        order: v.optional(v.string()),
      }),
    )
    .output(ActionWorkflowJobsResponseSchema),
  getAdminActionsRunners: oc
    .route({
      method: 'GET',
      path: '/admin/actions/runners',
      tags: ['admin'],
      summary: 'Get all runners',
      successDescription: 'RunnerList',
    })
    .input(
      v.object({
        disabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ActionRunnersResponseSchema),
  postAdminActionsRunnersRegistrationToken: oc.route({
    method: 'POST',
    path: '/admin/actions/runners/registration-token',
    tags: ['admin'],
    summary: 'Get a global actions runner registration token',
    successDescription: 'RegistrationToken is response related to registration token',
  }),
  getAdminActionsRunnersRunnerId: oc
    .route({
      method: 'GET',
      path: '/admin/actions/runners/{runner_id}',
      tags: ['admin'],
      summary: 'Get a global runner',
      successDescription: 'Runner',
    })
    .input(v.object({ runner_id: v.string() }))
    .output(ActionRunnerSchema),
  deleteAdminActionsRunnersRunnerId: oc
    .route({
      method: 'DELETE',
      path: '/admin/actions/runners/{runner_id}',
      tags: ['admin'],
      summary: 'Delete a global runner',
      successStatus: 204,
      successDescription: 'runner has been deleted',
    })
    .input(v.object({ runner_id: v.string() })),
  patchAdminActionsRunnersRunnerId: oc
    .route({
      method: 'PATCH',
      path: '/admin/actions/runners/{runner_id}',
      tags: ['admin'],
      summary: 'Update a global runner',
      successDescription: 'Runner',
    })
    .input(v.object({ runner_id: v.string(), disabled: v.boolean() }))
    .output(ActionRunnerSchema),
  getAdminActionsRuns: oc
    .route({
      method: 'GET',
      path: '/admin/actions/runs',
      tags: ['admin'],
      summary: 'Lists all runs',
      successDescription: 'WorkflowRunsList',
    })
    .input(
      v.object({
        event: v.optional(v.string()),
        branch: v.optional(v.string()),
        status: v.optional(v.string()),
        actor: v.optional(v.string()),
        head_sha: v.optional(v.string()),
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
    .output(ActionWorkflowRunsResponseSchema),
  getAdminActionsVariables: oc
    .route({
      method: 'GET',
      path: '/admin/actions/variables',
      tags: ['admin'],
      summary: 'Get the instance-level variables list',
      successDescription: 'VariableList',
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
    .output(v.array(ActionVariableSchema)),
  getAdminActionsVariablesVariablename: oc
    .route({
      method: 'GET',
      path: '/admin/actions/variables/{variablename}',
      tags: ['admin'],
      summary: 'Get an instance-level variable',
      successDescription: 'ActionVariable',
    })
    .input(v.object({ variablename: v.string() }))
    .output(ActionVariableSchema),
  postAdminActionsVariablesVariablename: oc
    .route({
      method: 'POST',
      path: '/admin/actions/variables/{variablename}',
      tags: ['admin'],
      summary: 'Create an instance-level variable',
      successStatus: 201,
      successDescription: 'successfully created the instance-level variable',
    })
    .input(
      v.object({
        variablename: v.string(),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of the variable to create')),
        ),
        value: v.pipe(v.string(), v.description('Value of the variable to create')),
      }),
    ),
  putAdminActionsVariablesVariablename: oc
    .route({
      method: 'PUT',
      path: '/admin/actions/variables/{variablename}',
      tags: ['admin'],
      summary: 'Update an instance-level variable',
      successStatus: 204,
      successDescription: 'response when updating an instance-level variable',
    })
    .input(
      v.object({
        variablename: v.string(),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of the variable to update')),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "New name for the variable. If the field is empty, the variable name won't be updated.",
            ),
          ),
        ),
        value: v.pipe(v.string(), v.description('Value of the variable to update')),
      }),
    ),
  deleteAdminActionsVariablesVariablename: oc
    .route({
      method: 'DELETE',
      path: '/admin/actions/variables/{variablename}',
      tags: ['admin'],
      summary: 'Delete an instance-level variable',
      successStatus: 204,
      successDescription: 'response when deleting an instance-level variable',
    })
    .input(v.object({ variablename: v.string() })),
  getAdminCron: oc
    .route({
      method: 'GET',
      path: '/admin/cron',
      tags: ['admin'],
      summary: 'List cron tasks',
      successDescription: 'CronList',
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
    .output(v.array(CronSchema)),
  postAdminCronTask: oc
    .route({
      method: 'POST',
      path: '/admin/cron/{task}',
      tags: ['admin'],
      summary: 'Run cron task',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ task: v.string() })),
  getAdminEmails: oc
    .route({
      method: 'GET',
      path: '/admin/emails',
      tags: ['admin'],
      summary: 'List all emails',
      successDescription: 'EmailList',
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
    .output(v.array(EmailSchema)),
  getAdminEmailsSearch: oc
    .route({
      method: 'GET',
      path: '/admin/emails/search',
      tags: ['admin'],
      summary: 'Search all emails',
      successDescription: 'EmailList',
    })
    .input(
      v.object({
        q: v.optional(v.string()),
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
    .output(v.array(EmailSchema)),
  getAdminHooks: oc
    .route({
      method: 'GET',
      path: '/admin/hooks',
      tags: ['admin'],
      summary: "List system's webhooks",
      successDescription: 'HookList',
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
        type: v.optional(v.optional(v.picklist(['system', 'default', 'all']), 'system')),
      }),
    )
    .output(v.array(HookSchema)),
  postAdminHooks: oc
    .route({
      method: 'POST',
      path: '/admin/hooks',
      tags: ['admin'],
      summary: 'Create a hook',
      successStatus: 201,
      successDescription: 'Hook',
    })
    .input(CreateHookOptionSchema)
    .output(HookSchema),
  getAdminHooksId: oc
    .route({
      method: 'GET',
      path: '/admin/hooks/{id}',
      tags: ['admin'],
      summary: 'Get a hook',
      successDescription: 'Hook',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(HookSchema),
  deleteAdminHooksId: oc
    .route({
      method: 'DELETE',
      path: '/admin/hooks/{id}',
      tags: ['admin'],
      summary: 'Delete a hook',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  patchAdminHooksId: oc
    .route({
      method: 'PATCH',
      path: '/admin/hooks/{id}',
      tags: ['admin'],
      summary: 'Update a hook',
      successDescription: 'Hook',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        active: v.optional(
          v.pipe(v.boolean(), v.description('Whether the webhook is active and will be triggered')),
        ),
        authorization_header: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Authorization header to include in webhook requests, omitted keeps the current value unless the url changes',
            ),
          ),
        ),
        branch_filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Branch filter pattern to determine which branches trigger the webhook, omitted keeps the current value',
            ),
          ),
        ),
        config: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Configuration settings for the webhook'),
          ),
        ),
        events: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of events that trigger this webhook, omitted or empty keeps the current events',
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Optional human-readable name'))),
      }),
    )
    .output(HookSchema),
  getAdminOrgs: oc
    .route({
      method: 'GET',
      path: '/admin/orgs',
      tags: ['admin'],
      summary: 'List all organizations',
      successDescription: 'OrganizationList',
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
    .output(v.array(OrganizationSchema)),
  getAdminPackages: oc
    .route({
      method: 'GET',
      path: '/admin/packages',
      tags: ['admin'],
      summary: 'List all packages',
      successDescription: 'PackageList',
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
        type: v.optional(
          v.picklist([
            'alpine',
            'arch',
            'cargo',
            'chef',
            'composer',
            'conan',
            'conda',
            'container',
            'cran',
            'debian',
            'generic',
            'go',
            'helm',
            'maven',
            'npm',
            'nuget',
            'pub',
            'pypi',
            'rpm',
            'rubygems',
            'swift',
            'terraform',
            'terraform-module',
            'vagrant',
          ]),
        ),
        q: v.optional(v.string()),
      }),
    )
    .output(v.array(PackageSchema)),
  getAdminUsers: oc
    .route({
      method: 'GET',
      path: '/admin/users',
      tags: ['admin'],
      summary: 'Search users according filter conditions',
      successDescription: 'UserList',
    })
    .input(
      v.object({
        source_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        login_name: v.optional(v.string()),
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
        sort: v.optional(v.string()),
        order: v.optional(v.string()),
        q: v.optional(v.string()),
        visibility: v.optional(v.string()),
        is_active: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        is_admin: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        is_restricted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        is_2fa_enabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        is_prohibit_login: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(UserSchema)),
  postAdminUsers: oc
    .route({
      method: 'POST',
      path: '/admin/users',
      tags: ['admin'],
      summary: 'Create a user',
      successStatus: 201,
      successDescription: 'User',
    })
    .input(CreateUserOptionSchema)
    .output(UserSchema),
  deleteAdminUsersUsername: oc
    .route({
      method: 'DELETE',
      path: '/admin/users/{username}',
      tags: ['admin'],
      summary: 'Delete a user',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        username: v.string(),
        purge: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  patchAdminUsersUsername: oc
    .route({
      method: 'PATCH',
      path: '/admin/users/{username}',
      tags: ['admin'],
      summary: 'Edit an existing user',
      successDescription: 'User',
    })
    .input(
      v.object({
        username: v.string(),
        active: v.optional(
          v.pipe(v.boolean(), v.description('Whether the user account is active')),
        ),
        admin: v.optional(
          v.pipe(v.boolean(), v.description('Whether the user has administrator privileges')),
        ),
        allow_create_organization: v.optional(
          v.pipe(v.boolean(), v.description('Whether the user can create organizations')),
        ),
        allow_git_hook: v.optional(
          v.pipe(v.boolean(), v.description('Whether the user can use Git hooks')),
        ),
        allow_import_local: v.optional(
          v.pipe(v.boolean(), v.description('Whether the user can import local repositories')),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description("The user's personal description or bio")),
        ),
        email: v.optional(
          v.pipe(v.pipe(v.string(), v.email()), v.description('The email address of the user')),
        ),
        full_name: v.optional(
          v.pipe(v.string(), v.description('The full display name of the user')),
        ),
        location: v.optional(v.pipe(v.string(), v.description("The user's location or address"))),
        login_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'identifier of the user, provided by the external authenticator (if configured)',
            ),
          ),
        ),
        max_repo_creation: v.optional(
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
            v.description('Maximum number of repositories the user can create'),
          ),
        ),
        must_change_password: v.optional(
          v.pipe(v.boolean(), v.description('Whether the user must change password on next login')),
        ),
        password: v.optional(
          v.pipe(v.string(), v.description('The plain text password for the user')),
        ),
        prohibit_login: v.optional(
          v.pipe(v.boolean(), v.description('Whether the user is prohibited from logging in')),
        ),
        restricted: v.optional(
          v.pipe(v.boolean(), v.description('Whether the user has restricted access privileges')),
        ),
        source_id: v.pipe(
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
          v.description('The authentication source ID to associate with the user'),
        ),
        type: v.optional(v.pipe(UserTypeStringSchema, v.description('The user type'))),
        visibility: v.optional(
          v.pipe(
            VisibilityStringSchema,
            v.description('User visibility level: public, limited, or private'),
          ),
        ),
        website: v.optional(v.pipe(v.string(), v.description("The user's personal website URL"))),
      }),
    )
    .output(UserSchema),
  getAdminUsersUsernameBadges: oc
    .route({
      method: 'GET',
      path: '/admin/users/{username}/badges',
      tags: ['admin'],
      summary: "List a user's badges",
      successDescription: 'BadgeList',
    })
    .input(v.object({ username: v.string() }))
    .output(v.array(BadgeSchema)),
  postAdminUsersUsernameBadges: oc
    .route({
      method: 'POST',
      path: '/admin/users/{username}/badges',
      tags: ['admin'],
      summary: 'Add a badge to a user',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        username: v.string(),
        badge_slugs: v.optional(
          v.pipe(v.array(v.string()), v.metadata({ examples: [['badge1', 'badge2']] })),
        ),
      }),
    ),
  deleteAdminUsersUsernameBadges: oc
    .route({
      method: 'DELETE',
      path: '/admin/users/{username}/badges',
      tags: ['admin'],
      summary: 'Remove a badge from a user',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        username: v.string(),
        badge_slugs: v.optional(
          v.pipe(v.array(v.string()), v.metadata({ examples: [['badge1', 'badge2']] })),
        ),
      }),
    ),
  postAdminUsersUsernameKeys: oc
    .route({
      method: 'POST',
      path: '/admin/users/{username}/keys',
      tags: ['admin'],
      summary: 'Add a public key on behalf of a user',
      successStatus: 201,
      successDescription: 'PublicKey',
    })
    .input(
      v.object({
        username: v.string(),
        key: v.pipe(v.string(), v.description('An armored SSH key to add')),
        read_only: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Describe if the key has only read access or read/write'),
          ),
        ),
        title: v.pipe(v.string(), v.description('Title of the key to add')),
      }),
    )
    .output(PublicKeySchema),
  deleteAdminUsersUsernameKeysId: oc
    .route({
      method: 'DELETE',
      path: '/admin/users/{username}/keys/{id}',
      tags: ['admin'],
      summary: "Delete a user's public key",
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        username: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postAdminUsersUsernameOrgs: oc
    .route({
      method: 'POST',
      path: '/admin/users/{username}/orgs',
      tags: ['admin'],
      summary: 'Create an organization',
      successStatus: 201,
      successDescription: 'Organization',
    })
    .input(
      v.object({
        username: v.string(),
        description: v.optional(
          v.pipe(v.string(), v.description('The description of the organization')),
        ),
        email: v.optional(
          v.pipe(v.string(), v.description('The email address of the organization')),
        ),
        full_name: v.optional(
          v.pipe(v.string(), v.description('The full display name of the organization')),
        ),
        location: v.optional(v.pipe(v.string(), v.description('The location of the organization'))),
        repo_admin_change_team_access: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether repository administrators can change team access'),
          ),
        ),
        visibility: v.optional(
          v.pipe(
            VisibilityStringSchema,
            v.description('possible values are `public` (default), `limited` or `private`'),
          ),
        ),
        website: v.optional(
          v.pipe(v.string(), v.description('The website URL of the organization')),
        ),
      }),
    )
    .output(OrganizationSchema),
  postAdminUsersUsernameRename: oc
    .route({
      method: 'POST',
      path: '/admin/users/{username}/rename',
      tags: ['admin'],
      summary: 'Rename a user',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        username: v.string(),
        new_username: v.pipe(
          v.string(),
          v.description(
            'New username for this user. This name cannot be in use yet by any other user.',
          ),
        ),
      }),
    ),
  postAdminUsersUsernameRepos: oc
    .route({
      method: 'POST',
      path: '/admin/users/{username}/repos',
      tags: ['admin'],
      summary: 'Create a repository on behalf of a user',
      successStatus: 201,
      successDescription: 'Repository',
    })
    .input(
      v.object({
        username: v.string(),
        auto_init: v.optional(
          v.pipe(v.boolean(), v.description('Whether the repository should be auto-initialized?')),
        ),
        default_branch: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'DefaultBranch of the repository (used when initializes and in template)',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of the repository to create')),
        ),
        gitignores: v.optional(v.pipe(v.string(), v.description('Gitignores to use'))),
        issue_labels: v.optional(v.pipe(v.string(), v.description('Label-Set to use'))),
        license: v.optional(v.pipe(v.string(), v.description('License to use'))),
        name: v.pipe(v.string(), v.description('Name of the repository to create')),
        object_format_name: v.optional(
          v.pipe(
            ObjectFormatNameSchema,
            v.description(
              'ObjectFormatName of the underlying git repository, empty string for default (sha1)',
            ),
          ),
        ),
        private: v.optional(
          v.pipe(v.boolean(), v.description('Whether the repository is private')),
        ),
        readme: v.optional(v.pipe(v.string(), v.description('Readme of the repository to create'))),
        template: v.optional(
          v.pipe(v.boolean(), v.description('Whether the repository is template')),
        ),
        trust_model: v.optional(
          v.pipe(
            v.picklist(['default', 'collaborator', 'committer', 'collaboratorcommitter']),
            v.description('TrustModel of the repository'),
          ),
        ),
      }),
    )
    .output(RepositorySchema),
  getGitignoreTemplates: oc
    .route({
      method: 'GET',
      path: '/gitignore/templates',
      tags: ['miscellaneous'],
      summary: 'Returns a list of all gitignore templates',
      successDescription: 'GitignoreTemplateList',
    })
    .output(v.array(v.string())),
  getGitignoreTemplatesName: oc
    .route({
      method: 'GET',
      path: '/gitignore/templates/{name}',
      tags: ['miscellaneous'],
      summary: 'Returns information about a gitignore template',
      successDescription: 'GitignoreTemplateInfo',
    })
    .input(v.object({ name: v.string() }))
    .output(GitignoreTemplateInfoSchema),
  getLabelTemplates: oc
    .route({
      method: 'GET',
      path: '/label/templates',
      tags: ['miscellaneous'],
      summary: 'Returns a list of all label templates',
      successDescription: 'LabelTemplateList',
    })
    .output(v.array(v.string())),
  getLabelTemplatesName: oc
    .route({
      method: 'GET',
      path: '/label/templates/{name}',
      tags: ['miscellaneous'],
      summary: 'Returns all labels in a template',
      successDescription: 'LabelTemplateInfo',
    })
    .input(v.object({ name: v.string() }))
    .output(v.array(LabelTemplateSchema)),
  getLicenses: oc
    .route({
      method: 'GET',
      path: '/licenses',
      tags: ['miscellaneous'],
      summary: 'Returns a list of all license templates',
      successDescription: 'LicenseTemplateList',
    })
    .output(v.array(LicensesTemplateListEntrySchema)),
  getLicensesName: oc
    .route({
      method: 'GET',
      path: '/licenses/{name}',
      tags: ['miscellaneous'],
      summary: 'Returns information about a license template',
      successDescription: 'LicenseTemplateInfo',
    })
    .input(v.object({ name: v.string() }))
    .output(LicenseTemplateInfoSchema),
  postMarkdown: oc
    .route({
      method: 'POST',
      path: '/markdown',
      tags: ['miscellaneous'],
      summary: 'Render a markdown document as HTML',
      successDescription: 'MarkdownRender is a rendered markdown document',
    })
    .input(MarkdownOptionSchema)
    .output(v.string()),
  postMarkdownRaw: oc
    .route({
      method: 'POST',
      path: '/markdown/raw',
      tags: ['miscellaneous'],
      summary: 'Render raw markdown as HTML',
      successDescription: 'MarkdownRender is a rendered markdown document',
    })
    .output(v.string()),
  postMarkup: oc
    .route({
      method: 'POST',
      path: '/markup',
      tags: ['miscellaneous'],
      summary: 'Render a markup document as HTML',
      successDescription: 'MarkupRender is a rendered markup document',
    })
    .input(MarkupOptionSchema)
    .output(v.string()),
  getNotifications: oc
    .route({
      method: 'GET',
      path: '/notifications',
      tags: ['notification'],
      summary: "List users's notification threads",
      successDescription: 'NotificationThreadList',
    })
    .input(
      v.object({
        all: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'status-types': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'subject-type': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['issue', 'pull', 'commit', 'repository'])),
          ),
        ),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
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
    .output(v.array(NotificationThreadSchema)),
  putNotifications: oc
    .route({
      method: 'PUT',
      path: '/notifications',
      tags: ['notification'],
      summary: 'Mark notification threads as read, pinned or unread',
      successStatus: 205,
      successDescription: 'NotificationThreadList',
    })
    .input(
      v.object({
        last_read_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        all: v.optional(v.string()),
        'status-types': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'to-status': v.optional(v.string()),
      }),
    )
    .output(v.array(NotificationThreadSchema)),
  getNotificationsNew: oc
    .route({
      method: 'GET',
      path: '/notifications/new',
      tags: ['notification'],
      summary: 'Check if unread notifications exist',
      successDescription: 'Number of unread notifications',
    })
    .output(NotificationCountSchema),
  getNotificationsThreadsId: oc
    .route({
      method: 'GET',
      path: '/notifications/threads/{id}',
      tags: ['notification'],
      summary: 'Get notification thread by ID',
      successDescription: 'NotificationThread',
    })
    .input(v.object({ id: v.string() }))
    .output(NotificationThreadSchema),
  patchNotificationsThreadsId: oc
    .route({
      method: 'PATCH',
      path: '/notifications/threads/{id}',
      tags: ['notification'],
      summary: 'Mark notification thread as read by ID',
      successStatus: 205,
      successDescription: 'NotificationThread',
    })
    .input(v.object({ id: v.string(), 'to-status': v.optional(v.optional(v.string(), 'read')) }))
    .output(NotificationThreadSchema),
  postOrgOrgRepos: oc
    .route({
      method: 'POST',
      path: '/org/{org}/repos',
      tags: ['organization'],
      summary: 'Create a repository in an organization',
      deprecated: true,
      successStatus: 201,
      successDescription: 'Repository',
    })
    .input(
      v.object({
        org: v.string(),
        auto_init: v.optional(
          v.pipe(v.boolean(), v.description('Whether the repository should be auto-initialized?')),
        ),
        default_branch: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'DefaultBranch of the repository (used when initializes and in template)',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of the repository to create')),
        ),
        gitignores: v.optional(v.pipe(v.string(), v.description('Gitignores to use'))),
        issue_labels: v.optional(v.pipe(v.string(), v.description('Label-Set to use'))),
        license: v.optional(v.pipe(v.string(), v.description('License to use'))),
        name: v.pipe(v.string(), v.description('Name of the repository to create')),
        object_format_name: v.optional(
          v.pipe(
            ObjectFormatNameSchema,
            v.description(
              'ObjectFormatName of the underlying git repository, empty string for default (sha1)',
            ),
          ),
        ),
        private: v.optional(
          v.pipe(v.boolean(), v.description('Whether the repository is private')),
        ),
        readme: v.optional(v.pipe(v.string(), v.description('Readme of the repository to create'))),
        template: v.optional(
          v.pipe(v.boolean(), v.description('Whether the repository is template')),
        ),
        trust_model: v.optional(
          v.pipe(
            v.picklist(['default', 'collaborator', 'committer', 'collaboratorcommitter']),
            v.description('TrustModel of the repository'),
          ),
        ),
      }),
    )
    .output(RepositorySchema),
  getOrgs: oc
    .route({
      method: 'GET',
      path: '/orgs',
      tags: ['organization'],
      summary: 'Get list of organizations',
      successDescription: 'OrganizationList',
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
    .output(v.array(OrganizationSchema)),
  postOrgs: oc
    .route({
      method: 'POST',
      path: '/orgs',
      tags: ['organization'],
      summary: 'Create an organization',
      successStatus: 201,
      successDescription: 'Organization',
    })
    .input(CreateOrgOptionSchema)
    .output(OrganizationSchema),
  getOrgsOrg: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}',
      tags: ['organization'],
      summary: 'Get an organization',
      successDescription: 'Organization',
    })
    .input(v.object({ org: v.string() }))
    .output(OrganizationSchema),
  deleteOrgsOrg: oc
    .route({
      method: 'DELETE',
      path: '/orgs/{org}',
      tags: ['organization'],
      summary: 'Delete an organization',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ org: v.string() })),
  patchOrgsOrg: oc
    .route({
      method: 'PATCH',
      path: '/orgs/{org}',
      tags: ['organization'],
      summary: 'Edit an organization',
      successDescription: 'Organization',
    })
    .input(
      v.object({
        org: v.string(),
        description: v.optional(
          v.pipe(v.string(), v.description('The description of the organization')),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('The email address of the organization; use empty string to clear'),
          ),
        ),
        full_name: v.optional(
          v.pipe(v.string(), v.description('The full display name of the organization')),
        ),
        location: v.optional(v.pipe(v.string(), v.description('The location of the organization'))),
        repo_admin_change_team_access: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether repository administrators can change team access'),
          ),
        ),
        visibility: v.optional(
          v.pipe(
            VisibilityStringSchema,
            v.description('possible values are `public`, `limited` or `private`'),
          ),
        ),
        website: v.optional(
          v.pipe(v.string(), v.description('The website URL of the organization')),
        ),
      }),
    )
    .output(OrganizationSchema),
  getOrgsOrgActionsJobs: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/actions/jobs',
      tags: ['organization'],
      summary: 'Get org-level workflow jobs',
      successDescription: 'WorkflowJobsList',
    })
    .input(
      v.object({
        org: v.string(),
        status: v.optional(v.string()),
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
    .output(ActionWorkflowJobsResponseSchema),
  getOrgsOrgActionsRunners: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/actions/runners',
      tags: ['organization'],
      summary: 'Get org-level runners',
      successDescription: 'RunnerList',
    })
    .input(
      v.object({
        org: v.string(),
        disabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ActionRunnersResponseSchema),
  postOrgsOrgActionsRunnersRegistrationToken: oc
    .route({
      method: 'POST',
      path: '/orgs/{org}/actions/runners/registration-token',
      tags: ['organization'],
      summary: "Get an organization's actions runner registration token",
      successDescription: 'RegistrationToken is response related to registration token',
    })
    .input(v.object({ org: v.string() })),
  getOrgsOrgActionsRunnersRunnerId: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/actions/runners/{runner_id}',
      tags: ['organization'],
      summary: 'Get an org-level runner',
      successDescription: 'Runner',
    })
    .input(v.object({ org: v.string(), runner_id: v.string() }))
    .output(ActionRunnerSchema),
  deleteOrgsOrgActionsRunnersRunnerId: oc
    .route({
      method: 'DELETE',
      path: '/orgs/{org}/actions/runners/{runner_id}',
      tags: ['organization'],
      summary: 'Delete an org-level runner',
      successStatus: 204,
      successDescription: 'runner has been deleted',
    })
    .input(v.object({ org: v.string(), runner_id: v.string() })),
  patchOrgsOrgActionsRunnersRunnerId: oc
    .route({
      method: 'PATCH',
      path: '/orgs/{org}/actions/runners/{runner_id}',
      tags: ['organization'],
      summary: 'Update an org-level runner',
      successDescription: 'Runner',
    })
    .input(v.object({ org: v.string(), runner_id: v.string(), disabled: v.boolean() }))
    .output(ActionRunnerSchema),
  getOrgsOrgActionsRuns: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/actions/runs',
      tags: ['organization'],
      summary: 'Get org-level workflow runs',
      successDescription: 'WorkflowRunsList',
    })
    .input(
      v.object({
        org: v.string(),
        event: v.optional(v.string()),
        branch: v.optional(v.string()),
        status: v.optional(v.string()),
        actor: v.optional(v.string()),
        head_sha: v.optional(v.string()),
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
    .output(ActionWorkflowRunsResponseSchema),
  getOrgsOrgActionsSecrets: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/actions/secrets',
      tags: ['organization'],
      summary: "List an organization's actions secrets",
      successDescription: 'SecretList',
    })
    .input(
      v.object({
        org: v.string(),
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
    .output(v.array(SecretSchema)),
  putOrgsOrgActionsSecretsSecretname: oc
    .route({
      method: 'PUT',
      path: '/orgs/{org}/actions/secrets/{secretname}',
      tags: ['organization'],
      summary: 'Create or Update a secret value in an organization',
      successStatus: 201,
      successDescription: 'response when creating a secret',
    })
    .input(
      v.object({
        org: v.string(),
        secretname: v.string(),
        data: v.pipe(v.string(), v.description('Data of the secret to update')),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of the secret to update')),
        ),
      }),
    ),
  deleteOrgsOrgActionsSecretsSecretname: oc
    .route({
      method: 'DELETE',
      path: '/orgs/{org}/actions/secrets/{secretname}',
      tags: ['organization'],
      summary: 'Delete a secret in an organization',
      successStatus: 204,
      successDescription: 'delete one secret of the organization',
    })
    .input(v.object({ org: v.string(), secretname: v.string() })),
  getOrgsOrgActionsVariables: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/actions/variables',
      tags: ['organization'],
      summary: 'Get an org-level variables list',
      successDescription: 'VariableList',
    })
    .input(
      v.object({
        org: v.string(),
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
    .output(v.array(ActionVariableSchema)),
  getOrgsOrgActionsVariablesVariablename: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/actions/variables/{variablename}',
      tags: ['organization'],
      summary: 'Get an org-level variable',
      successDescription: 'ActionVariable',
    })
    .input(v.object({ org: v.string(), variablename: v.string() }))
    .output(ActionVariableSchema),
  postOrgsOrgActionsVariablesVariablename: oc
    .route({
      method: 'POST',
      path: '/orgs/{org}/actions/variables/{variablename}',
      tags: ['organization'],
      summary: 'Create an org-level variable',
      successStatus: 201,
      successDescription: 'successfully created the org-level variable',
    })
    .input(
      v.object({
        org: v.string(),
        variablename: v.string(),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of the variable to create')),
        ),
        value: v.pipe(v.string(), v.description('Value of the variable to create')),
      }),
    ),
  putOrgsOrgActionsVariablesVariablename: oc
    .route({
      method: 'PUT',
      path: '/orgs/{org}/actions/variables/{variablename}',
      tags: ['organization'],
      summary: 'Update an org-level variable',
      successStatus: 201,
      successDescription: 'response when updating an org-level variable',
    })
    .input(
      v.object({
        org: v.string(),
        variablename: v.string(),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of the variable to update')),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "New name for the variable. If the field is empty, the variable name won't be updated.",
            ),
          ),
        ),
        value: v.pipe(v.string(), v.description('Value of the variable to update')),
      }),
    ),
  deleteOrgsOrgActionsVariablesVariablename: oc
    .route({
      method: 'DELETE',
      path: '/orgs/{org}/actions/variables/{variablename}',
      tags: ['organization'],
      summary: 'Delete an org-level variable',
      successDescription: 'ActionVariable',
    })
    .input(v.object({ org: v.string(), variablename: v.string() }))
    .output(ActionVariableSchema),
  getOrgsOrgActivitiesFeeds: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/activities/feeds',
      tags: ['organization'],
      summary: "List an organization's activity feeds",
      successDescription: 'ActivityFeedsList',
    })
    .input(
      v.object({
        org: v.string(),
        date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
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
    .output(v.array(ActivitySchema)),
  postOrgsOrgAvatar: oc
    .route({
      method: 'POST',
      path: '/orgs/{org}/avatar',
      tags: ['organization'],
      summary: 'Update Avatar',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        org: v.string(),
        image: v.optional(v.pipe(v.string(), v.description('image must be base64 encoded'))),
      }),
    ),
  deleteOrgsOrgAvatar: oc
    .route({
      method: 'DELETE',
      path: '/orgs/{org}/avatar',
      tags: ['organization'],
      summary: 'Delete Avatar',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ org: v.string() })),
  getOrgsOrgBlocks: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/blocks',
      tags: ['organization'],
      summary: 'List users blocked by the organization',
      successDescription: 'UserList',
    })
    .input(
      v.object({
        org: v.string(),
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
    .output(v.array(UserSchema)),
  getOrgsOrgBlocksUsername: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/blocks/{username}',
      tags: ['organization'],
      summary: 'Check if a user is blocked by the organization',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ org: v.string(), username: v.string() })),
  putOrgsOrgBlocksUsername: oc
    .route({
      method: 'PUT',
      path: '/orgs/{org}/blocks/{username}',
      tags: ['organization'],
      summary: 'Block a user',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ org: v.string(), username: v.string(), note: v.optional(v.string()) })),
  deleteOrgsOrgBlocksUsername: oc
    .route({
      method: 'DELETE',
      path: '/orgs/{org}/blocks/{username}',
      tags: ['organization'],
      summary: 'Unblock a user',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ org: v.string(), username: v.string() })),
  getOrgsOrgHooks: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/hooks',
      tags: ['organization'],
      summary: "List an organization's webhooks",
      successDescription: 'HookList',
    })
    .input(
      v.object({
        org: v.string(),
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
    .output(v.array(HookSchema)),
  postOrgsOrgHooks: oc
    .route({
      method: 'POST',
      path: '/orgs/{org}/hooks',
      tags: ['organization'],
      summary: 'Create a hook',
      successStatus: 201,
      successDescription: 'Hook',
    })
    .input(
      v.object({
        org: v.string(),
        active: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description('Whether the webhook should be active upon creation'),
          ),
        ),
        authorization_header: v.optional(
          v.pipe(v.string(), v.description('Authorization header to include in webhook requests')),
        ),
        branch_filter: v.optional(
          v.pipe(
            v.string(),
            v.description('Branch filter pattern to determine which branches trigger the webhook'),
          ),
        ),
        config: CreateHookOptionConfigSchema,
        events: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('List of events that will trigger this webhook'),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('Optional human-readable name for the webhook')),
        ),
        type: v.pipe(
          v.picklist([
            'dingtalk',
            'discord',
            'gitea',
            'gogs',
            'msteams',
            'slack',
            'telegram',
            'feishu',
            'wechatwork',
            'packagist',
          ]),
          v.description('The type of the webhook to create'),
        ),
      }),
    )
    .output(HookSchema),
  getOrgsOrgHooksId: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/hooks/{id}',
      tags: ['organization'],
      summary: 'Get a hook',
      successDescription: 'Hook',
    })
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(HookSchema),
  deleteOrgsOrgHooksId: oc
    .route({
      method: 'DELETE',
      path: '/orgs/{org}/hooks/{id}',
      tags: ['organization'],
      summary: 'Delete a hook',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  patchOrgsOrgHooksId: oc
    .route({
      method: 'PATCH',
      path: '/orgs/{org}/hooks/{id}',
      tags: ['organization'],
      summary: 'Update a hook',
      successDescription: 'Hook',
    })
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        active: v.optional(
          v.pipe(v.boolean(), v.description('Whether the webhook is active and will be triggered')),
        ),
        authorization_header: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Authorization header to include in webhook requests, omitted keeps the current value unless the url changes',
            ),
          ),
        ),
        branch_filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Branch filter pattern to determine which branches trigger the webhook, omitted keeps the current value',
            ),
          ),
        ),
        config: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Configuration settings for the webhook'),
          ),
        ),
        events: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of events that trigger this webhook, omitted or empty keeps the current events',
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Optional human-readable name'))),
      }),
    )
    .output(HookSchema),
  getOrgsOrgLabels: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/labels',
      tags: ['organization'],
      summary: "List an organization's labels",
      successDescription: 'LabelList',
    })
    .input(
      v.object({
        org: v.string(),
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
    .output(v.array(LabelSchema)),
  postOrgsOrgLabels: oc
    .route({
      method: 'POST',
      path: '/orgs/{org}/labels',
      tags: ['organization'],
      summary: 'Create a label for an organization',
      successStatus: 201,
      successDescription: 'Label',
    })
    .input(
      v.object({
        org: v.string(),
        color: v.pipe(v.string(), v.metadata({ examples: ['#00aabb'] })),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description("Description provides additional context about the label's purpose"),
          ),
        ),
        exclusive: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        is_archived: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        name: v.pipe(v.string(), v.description('Name is the display name for the new label')),
      }),
    )
    .output(LabelSchema),
  getOrgsOrgLabelsId: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/labels/{id}',
      tags: ['organization'],
      summary: 'Get a single label',
      successDescription: 'Label',
    })
    .input(v.object({ org: v.string(), id: v.string() }))
    .output(LabelSchema),
  deleteOrgsOrgLabelsId: oc
    .route({
      method: 'DELETE',
      path: '/orgs/{org}/labels/{id}',
      tags: ['organization'],
      summary: 'Delete a label',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ org: v.string(), id: v.string() })),
  patchOrgsOrgLabelsId: oc
    .route({
      method: 'PATCH',
      path: '/orgs/{org}/labels/{id}',
      tags: ['organization'],
      summary: 'Update a label',
      successDescription: 'Label',
    })
    .input(
      v.object({
        org: v.string(),
        id: v.string(),
        color: v.optional(v.pipe(v.string(), v.metadata({ examples: ['#00aabb'] }))),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description("Description provides additional context about the label's purpose"),
          ),
        ),
        exclusive: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        is_archived: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        name: v.optional(
          v.pipe(v.string(), v.description('Name is the new display name for the label')),
        ),
      }),
    )
    .output(LabelSchema),
  getOrgsOrgMembers: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/members',
      tags: ['organization'],
      summary: "List an organization's members",
      successDescription: 'UserList',
    })
    .input(
      v.object({
        org: v.string(),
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
    .output(v.array(UserSchema)),
  getOrgsOrgMembersUsername: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/members/{username}',
      tags: ['organization'],
      summary: 'Check if a user is a member of an organization',
      successStatus: 204,
      successDescription: 'user is a member',
    })
    .input(v.object({ org: v.string(), username: v.string() })),
  deleteOrgsOrgMembersUsername: oc
    .route({
      method: 'DELETE',
      path: '/orgs/{org}/members/{username}',
      tags: ['organization'],
      summary: 'Remove a member from an organization',
      successStatus: 204,
      successDescription: 'member removed',
    })
    .input(v.object({ org: v.string(), username: v.string() })),
  getOrgsOrgProjects: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/projects',
      tags: ['organization'],
      summary: "List an organization's projects",
      successDescription: 'ProjectList',
    })
    .input(
      v.object({
        org: v.string(),
        state: v.optional(v.optional(v.picklist(['open', 'closed', 'all']), 'open')),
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
    .output(v.array(ProjectSchema)),
  postOrgsOrgProjects: oc
    .route({
      method: 'POST',
      path: '/orgs/{org}/projects',
      tags: ['organization'],
      summary: 'Create a project owned by an organization',
      successStatus: 201,
      successDescription: 'Project',
    })
    .input(
      v.object({
        org: v.string(),
        card_type: v.optional(
          v.pipe(v.string(), v.description('Card type: "text_only" or "images_and_text"')),
        ),
        description: v.optional(v.string()),
        template_type: v.optional(
          v.pipe(
            v.string(),
            v.description('Template type: "none", "basic_kanban" or "bug_triage"'),
          ),
        ),
        title: v.string(),
      }),
    )
    .output(ProjectSchema),
  getOrgsOrgProjectsId: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/projects/{id}',
      tags: ['organization'],
      summary: 'Get a project',
      successDescription: 'Project',
    })
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ProjectSchema),
  deleteOrgsOrgProjectsId: oc
    .route({
      method: 'DELETE',
      path: '/orgs/{org}/projects/{id}',
      tags: ['organization'],
      summary: 'Delete a project',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  patchOrgsOrgProjectsId: oc
    .route({
      method: 'PATCH',
      path: '/orgs/{org}/projects/{id}',
      tags: ['organization'],
      summary: 'Edit a project',
      successDescription: 'Project',
    })
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        card_type: v.optional(
          v.pipe(v.string(), v.description('Card type: "text_only" or "images_and_text"')),
        ),
        description: v.optional(v.string()),
        state: v.optional(StateTypeSchema),
        title: v.optional(v.string()),
      }),
    )
    .output(ProjectSchema),
  getOrgsOrgProjectsIdColumns: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/projects/{id}/columns',
      tags: ['organization'],
      summary: "List a project's columns",
      successDescription: 'ProjectColumnList',
    })
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
    .output(v.array(ProjectColumnSchema)),
  postOrgsOrgProjectsIdColumns: oc
    .route({
      method: 'POST',
      path: '/orgs/{org}/projects/{id}/columns',
      tags: ['organization'],
      summary: 'Create a column in a project',
      successStatus: 201,
      successDescription: 'ProjectColumn',
    })
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        color: v.optional(
          v.pipe(v.string(), v.description('Column color in 6-digit hex format, e.g. #FF0000')),
        ),
        title: v.string(),
      }),
    )
    .output(ProjectColumnSchema),
  postOrgsOrgProjectsIdColumnsMove: oc
    .route({
      method: 'POST',
      path: '/orgs/{org}/projects/{id}/columns/move',
      tags: ['organization'],
      summary: "Reorder a project's columns",
      description:
        'Reorders every column of the project at once. The body lists all column IDs in their new order.',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_ids: v.pipe(
          v.array(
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
          v.description('Every column ID of the project, in the desired left-to-right order'),
        ),
      }),
    ),
  getOrgsOrgProjectsIdColumnsColumnId: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/projects/{id}/columns/{column_id}',
      tags: ['organization'],
      summary: 'Get a project column',
      successDescription: 'ProjectColumn',
    })
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ProjectColumnSchema),
  deleteOrgsOrgProjectsIdColumnsColumnId: oc
    .route({
      method: 'DELETE',
      path: '/orgs/{org}/projects/{id}/columns/{column_id}',
      tags: ['organization'],
      summary: 'Delete a project column',
      description:
        'The default column cannot be deleted while it is still the column new issues land in.',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  patchOrgsOrgProjectsIdColumnsColumnId: oc
    .route({
      method: 'PATCH',
      path: '/orgs/{org}/projects/{id}/columns/{column_id}',
      tags: ['organization'],
      summary: 'Edit a project column',
      successDescription: 'ProjectColumn',
    })
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        color: v.optional(
          v.pipe(v.string(), v.description('Column color in 6-digit hex format, e.g. #FF0000')),
        ),
        sorting: v.optional(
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
            v.description('Position of the column within the project, between -128 and 127'),
          ),
        ),
        title: v.optional(v.string()),
      }),
    )
    .output(ProjectColumnSchema),
  postOrgsOrgProjectsIdColumnsColumnIdDefault: oc
    .route({
      method: 'POST',
      path: '/orgs/{org}/projects/{id}/columns/{column_id}/default',
      tags: ['organization'],
      summary: "Set a project's default column",
      description: 'The default column is where newly assigned issues land.',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getOrgsOrgProjectsIdColumnsColumnIdIssues: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/projects/{id}/columns/{column_id}/issues',
      tags: ['organization'],
      summary: 'List the issues in a project column',
      successDescription: 'IssueList',
    })
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
    .output(v.array(IssueSchema)),
  postOrgsOrgProjectsIdColumnsColumnIdIssuesIssueId: oc
    .route({
      method: 'POST',
      path: '/orgs/{org}/projects/{id}/columns/{column_id}/issues/{issue_id}',
      tags: ['organization'],
      summary: 'Add an issue to a project column',
      description:
        'Assigns the issue to the project if it is not a member yet, then places it in the column.',
      successStatus: 201,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issue_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  deleteOrgsOrgProjectsIdColumnsColumnIdIssuesIssueId: oc
    .route({
      method: 'DELETE',
      path: '/orgs/{org}/projects/{id}/columns/{column_id}/issues/{issue_id}',
      tags: ['organization'],
      summary: 'Remove an issue from a project column',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issue_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postOrgsOrgProjectsIdIssuesIssueIdMove: oc
    .route({
      method: 'POST',
      path: '/orgs/{org}/projects/{id}/issues/{issue_id}/move',
      tags: ['organization'],
      summary: "Move an issue between a project's columns",
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issue_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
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
          v.description('Target column to move the issue into'),
        ),
        sorting: v.optional(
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
              'Position within the column, ascending. Omit to append. Negative values sort above\nthe rest, equal values are ordered newest first.',
            ),
          ),
        ),
      }),
    ),
  getOrgsOrgProjectsIdWorkflows: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/projects/{id}/workflows',
      tags: ['organization'],
      summary: "List a project's workflows",
      successDescription: 'ProjectWorkflowList',
    })
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
    .output(v.array(ProjectWorkflowSchema)),
  postOrgsOrgProjectsIdWorkflows: oc
    .route({
      method: 'POST',
      path: '/orgs/{org}/projects/{id}/workflows',
      tags: ['organization'],
      summary: 'Create a project workflow',
      successStatus: 201,
      successDescription: 'ProjectWorkflow',
    })
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        actions: v.optional(ProjectWorkflowActionsSchema),
        enabled: v.optional(v.pipe(v.boolean(), v.description('defaults to true'))),
        event: v.string(),
        filters: v.optional(ProjectWorkflowFiltersSchema),
      }),
    )
    .output(ProjectWorkflowSchema),
  getOrgsOrgProjectsIdWorkflowsWorkflowId: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/projects/{id}/workflows/{workflow_id}',
      tags: ['organization'],
      summary: 'Get a project workflow',
      successDescription: 'ProjectWorkflow',
    })
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        workflow_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ProjectWorkflowSchema),
  deleteOrgsOrgProjectsIdWorkflowsWorkflowId: oc
    .route({
      method: 'DELETE',
      path: '/orgs/{org}/projects/{id}/workflows/{workflow_id}',
      tags: ['organization'],
      summary: 'Delete a project workflow',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        workflow_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  patchOrgsOrgProjectsIdWorkflowsWorkflowId: oc
    .route({
      method: 'PATCH',
      path: '/orgs/{org}/projects/{id}/workflows/{workflow_id}',
      tags: ['organization'],
      summary: 'Edit a project workflow',
      successDescription: 'ProjectWorkflow',
    })
    .input(
      v.object({
        org: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        workflow_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        actions: v.optional(ProjectWorkflowActionsSchema),
        enabled: v.optional(v.boolean()),
        filters: v.optional(ProjectWorkflowFiltersSchema),
      }),
    )
    .output(ProjectWorkflowSchema),
  getOrgsOrgPublicMembers: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/public_members',
      tags: ['organization'],
      summary: "List an organization's public members",
      successDescription: 'UserList',
    })
    .input(
      v.object({
        org: v.string(),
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
    .output(v.array(UserSchema)),
  getOrgsOrgPublicMembersUsername: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/public_members/{username}',
      tags: ['organization'],
      summary: 'Check if a user is a public member of an organization',
      successStatus: 204,
      successDescription: 'user is a public member',
    })
    .input(v.object({ org: v.string(), username: v.string() })),
  putOrgsOrgPublicMembersUsername: oc
    .route({
      method: 'PUT',
      path: '/orgs/{org}/public_members/{username}',
      tags: ['organization'],
      summary: "Publicize a user's membership",
      successStatus: 204,
      successDescription: 'membership publicized',
    })
    .input(v.object({ org: v.string(), username: v.string() })),
  deleteOrgsOrgPublicMembersUsername: oc
    .route({
      method: 'DELETE',
      path: '/orgs/{org}/public_members/{username}',
      tags: ['organization'],
      summary: "Conceal a user's membership",
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ org: v.string(), username: v.string() })),
  postOrgsOrgRename: oc
    .route({
      method: 'POST',
      path: '/orgs/{org}/rename',
      tags: ['organization'],
      summary: 'Rename an organization',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        org: v.string(),
        new_name: v.pipe(
          v.string(),
          v.description(
            'New username for this org. This name cannot be in use yet by any other user.',
          ),
        ),
      }),
    ),
  getOrgsOrgRepos: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/repos',
      tags: ['organization'],
      summary: "List an organization's repos",
      successDescription: 'RepositoryList',
    })
    .input(
      v.object({
        org: v.string(),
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
    .output(v.array(RepositorySchema)),
  postOrgsOrgRepos: oc
    .route({
      method: 'POST',
      path: '/orgs/{org}/repos',
      tags: ['organization'],
      summary: 'Create a repository in an organization',
      successStatus: 201,
      successDescription: 'Repository',
    })
    .input(
      v.object({
        org: v.string(),
        auto_init: v.optional(
          v.pipe(v.boolean(), v.description('Whether the repository should be auto-initialized?')),
        ),
        default_branch: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'DefaultBranch of the repository (used when initializes and in template)',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of the repository to create')),
        ),
        gitignores: v.optional(v.pipe(v.string(), v.description('Gitignores to use'))),
        issue_labels: v.optional(v.pipe(v.string(), v.description('Label-Set to use'))),
        license: v.optional(v.pipe(v.string(), v.description('License to use'))),
        name: v.pipe(v.string(), v.description('Name of the repository to create')),
        object_format_name: v.optional(
          v.pipe(
            ObjectFormatNameSchema,
            v.description(
              'ObjectFormatName of the underlying git repository, empty string for default (sha1)',
            ),
          ),
        ),
        private: v.optional(
          v.pipe(v.boolean(), v.description('Whether the repository is private')),
        ),
        readme: v.optional(v.pipe(v.string(), v.description('Readme of the repository to create'))),
        template: v.optional(
          v.pipe(v.boolean(), v.description('Whether the repository is template')),
        ),
        trust_model: v.optional(
          v.pipe(
            v.picklist(['default', 'collaborator', 'committer', 'collaboratorcommitter']),
            v.description('TrustModel of the repository'),
          ),
        ),
      }),
    )
    .output(RepositorySchema),
  deleteOrgsOrgRepos: oc
    .route({
      method: 'DELETE',
      path: '/orgs/{org}/repos',
      tags: ['organization'],
      summary: 'Delete all repositories in an organization',
      successStatus: 202,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ org: v.string() })),
  getOrgsOrgTeams: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/teams',
      tags: ['organization'],
      summary: "List an organization's teams",
      successDescription: 'TeamList',
    })
    .input(
      v.object({
        org: v.string(),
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
    .output(v.array(TeamSchema)),
  postOrgsOrgTeams: oc
    .route({
      method: 'POST',
      path: '/orgs/{org}/teams',
      tags: ['organization'],
      summary: 'Create a team',
      successStatus: 201,
      successDescription: 'Team',
    })
    .input(
      v.object({
        org: v.string(),
        can_create_org_repo: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the team can create repositories in the organization'),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('The description of the team'))),
        includes_all_repositories: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the team has access to all repositories in the organization'),
          ),
        ),
        name: v.string(),
        permission: v.optional(
          v.pipe(
            RepoWritePermissionSchema,
            v.description('All units have this permission (read/write/admin)'),
          ),
        ),
        units: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Deprecated: This variable should be replaced by UnitsMap and will be dropped in later versions.',
            ),
            v.metadata({
              examples: [
                [
                  'repo.actions',
                  'repo.packages',
                  'repo.code',
                  'repo.issues',
                  'repo.ext_issues',
                  'repo.wiki',
                  'repo.pulls',
                  'repo.releases',
                  'repo.projects',
                  'repo.ext_wiki',
                ],
              ],
              deprecated: true,
            }),
          ),
        ),
        units_map: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.metadata({
              examples: [
                {
                  'repo.actions': 'read',
                  'repo.code': 'read',
                  'repo.ext_issues': 'none',
                  'repo.ext_wiki': 'none',
                  'repo.issues': 'write',
                  'repo.packages': 'read',
                  'repo.projects': 'none',
                  'repo.pulls': 'owner',
                  'repo.releases': 'none',
                  'repo.wiki': 'admin',
                },
              ],
            }),
          ),
        ),
        visibility: v.optional(
          v.pipe(
            TeamVisibilitySchema,
            v.description(
              'Team visibility within the organization. Defaults to the instance\'s default team visibility, "private" unless configured.',
            ),
          ),
        ),
      }),
    )
    .output(TeamSchema),
  getOrgsOrgTeamsSearch: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/teams/search',
      tags: ['organization'],
      summary: 'Search for teams within an organization',
      successDescription: 'SearchResults of a successful search',
    })
    .input(
      v.object({
        org: v.string(),
        q: v.optional(v.string()),
        include_desc: v.optional(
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
    .output(v.partial(v.object({ data: v.array(TeamSchema), ok: v.boolean() }))),
  getPackagesOwner: oc
    .route({
      method: 'GET',
      path: '/packages/{owner}',
      tags: ['package'],
      summary: 'Gets all packages of an owner',
      successDescription: 'PackageList',
    })
    .input(
      v.object({
        owner: v.string(),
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
        type: v.optional(
          v.picklist([
            'alpine',
            'arch',
            'cargo',
            'chef',
            'composer',
            'conan',
            'conda',
            'container',
            'cran',
            'debian',
            'generic',
            'go',
            'helm',
            'maven',
            'npm',
            'nuget',
            'pub',
            'pypi',
            'rpm',
            'rubygems',
            'swift',
            'terraform',
            'terraform-module',
            'vagrant',
          ]),
        ),
        q: v.optional(v.string()),
      }),
    )
    .output(v.array(PackageSchema)),
  getPackagesOwnerTypeName: oc
    .route({
      method: 'GET',
      path: '/packages/{owner}/{type}/{name}',
      tags: ['package'],
      summary: 'Gets all versions of a package',
      successDescription: 'PackageList',
    })
    .input(
      v.object({
        owner: v.string(),
        type: v.string(),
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
    .output(v.array(PackageSchema)),
  deletePackagesOwnerTypeName: oc
    .route({
      method: 'DELETE',
      path: '/packages/{owner}/{type}/{name}',
      tags: ['package'],
      summary: 'Delete a package',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ owner: v.string(), type: v.string(), name: v.string() })),
  getPackagesOwnerTypeNameLatest: oc
    .route({
      method: 'GET',
      path: '/packages/{owner}/{type}/{name}/-/latest',
      tags: ['package'],
      summary: 'Gets the latest version of a package',
      successDescription: 'Package',
    })
    .input(v.object({ owner: v.string(), type: v.string(), name: v.string() }))
    .output(PackageSchema),
  postPackagesOwnerTypeNameLinkRepoName: oc
    .route({
      method: 'POST',
      path: '/packages/{owner}/{type}/{name}/-/link/{repo_name}',
      tags: ['package'],
      summary: 'Link a package to a repository',
      successStatus: 201,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({ owner: v.string(), type: v.string(), name: v.string(), repo_name: v.string() }),
    ),
  postPackagesOwnerTypeNameUnlink: oc
    .route({
      method: 'POST',
      path: '/packages/{owner}/{type}/{name}/-/unlink',
      tags: ['package'],
      summary: 'Unlink a package from a repository',
      successStatus: 201,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ owner: v.string(), type: v.string(), name: v.string() })),
  getPackagesOwnerTypeNameVersion: oc
    .route({
      method: 'GET',
      path: '/packages/{owner}/{type}/{name}/{version}',
      tags: ['package'],
      summary: 'Gets a package',
      successDescription: 'Package',
    })
    .input(v.object({ owner: v.string(), type: v.string(), name: v.string(), version: v.string() }))
    .output(PackageSchema),
  deletePackagesOwnerTypeNameVersion: oc
    .route({
      method: 'DELETE',
      path: '/packages/{owner}/{type}/{name}/{version}',
      tags: ['package'],
      summary: 'Delete a package version',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({ owner: v.string(), type: v.string(), name: v.string(), version: v.string() }),
    ),
  getPackagesOwnerTypeNameVersionFiles: oc
    .route({
      method: 'GET',
      path: '/packages/{owner}/{type}/{name}/{version}/files',
      tags: ['package'],
      summary: 'Gets all files of a package',
      successDescription: 'PackageFileList',
    })
    .input(v.object({ owner: v.string(), type: v.string(), name: v.string(), version: v.string() }))
    .output(v.array(PackageFileSchema)),
  getReposIssuesSearch: oc
    .route({
      method: 'GET',
      path: '/repos/issues/search',
      tags: ['issue'],
      summary: 'Search for issues across the repositories that the user has access to',
      successDescription: 'IssueList',
    })
    .input(
      v.object({
        state: v.optional(v.optional(v.picklist(['open', 'closed', 'all']), 'open')),
        labels: v.optional(v.string()),
        milestones: v.optional(v.string()),
        q: v.optional(v.string()),
        type: v.optional(v.picklist(['issues', 'pulls'])),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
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
        assigned: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        created: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        mentioned: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        review_requested: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        reviewed: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        owner: v.optional(v.string()),
        created_by: v.optional(v.string()),
        team: v.optional(v.string()),
        page: v.optional(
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
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
      }),
    )
    .output(v.array(IssueSchema)),
  postReposMigrate: oc
    .route({
      method: 'POST',
      path: '/repos/migrate',
      tags: ['repository'],
      summary: 'Migrate a remote git repository',
      successStatus: 201,
      successDescription: 'Repository',
    })
    .input(MigrateRepoOptionsSchema)
    .output(RepositorySchema),
  getReposSearch: oc
    .route({
      method: 'GET',
      path: '/repos/search',
      tags: ['repository'],
      summary: 'Search for repositories',
      successDescription: 'SearchResults',
    })
    .input(
      v.object({
        q: v.optional(v.string()),
        topic: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        includeDesc: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        uid: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        priority_owner_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        team_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        starredBy: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        private: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        is_private: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        template: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        archived: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        mode: v.optional(v.string()),
        exclusive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        sort: v.optional(v.string()),
        order: v.optional(v.string()),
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
    .output(SearchResultsSchema),
  getReposOwnerRepo: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}',
      tags: ['repository'],
      summary: 'Get a repository',
      successDescription: 'Repository',
    })
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(RepositorySchema),
  deleteReposOwnerRepo: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}',
      tags: ['repository'],
      summary: 'Delete a repository',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ owner: v.string(), repo: v.string() })),
  patchReposOwnerRepo: oc
    .route({
      method: 'PATCH',
      path: '/repos/{owner}/{repo}',
      tags: ['repository'],
      summary: "Edit a repository's properties. Only fields that are set will be changed.",
      successDescription: 'Repository',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        allow_fast_forward_only_merge: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'either `true` to allow fast-forward-only merging pull requests, or `false` to prevent fast-forward-only merging.',
            ),
          ),
        ),
        allow_manual_merge: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'either `true` to allow mark pr as merged manually, or `false` to prevent it.',
            ),
          ),
        ),
        allow_merge_commits: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'either `true` to allow merging pull requests with a merge commit, or `false` to prevent merging pull requests with merge commits.',
            ),
          ),
        ),
        allow_merge_update: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'either `true` to allow updating pull request branch by merge, or `false` to prevent it.',
            ),
          ),
        ),
        allow_rebase: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'either `true` to allow rebase-merging pull requests, or `false` to prevent rebase-merging.',
            ),
          ),
        ),
        allow_rebase_explicit: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'either `true` to allow rebase with explicit merge commits (--no-ff), or `false` to prevent rebase with explicit merge commits.',
            ),
          ),
        ),
        allow_rebase_update: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'either `true` to allow updating pull request branch by rebase, or `false` to prevent it.',
            ),
          ),
        ),
        allow_squash_merge: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'either `true` to allow squash-merging pull requests, or `false` to prevent squash-merging.',
            ),
          ),
        ),
        archived: v.optional(
          v.pipe(v.boolean(), v.description('set to `true` to archive this repository.')),
        ),
        autodetect_manual_merge: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'either `true` to enable AutodetectManualMerge, or `false` to prevent it. Note: In some special cases, misjudgments can occur.',
            ),
          ),
        ),
        default_allow_maintainer_edit: v.optional(
          v.pipe(
            v.boolean(),
            v.description('set to `true` to allow edits from maintainers by default'),
          ),
        ),
        default_branch: v.optional(
          v.pipe(v.string(), v.description('sets the default branch for this repository.')),
        ),
        default_delete_branch_after_merge: v.optional(
          v.pipe(
            v.boolean(),
            v.description('set to `true` to delete pr branch after merge by default'),
          ),
        ),
        default_merge_style: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'set to a merge style to be used by this repository: "merge", "rebase", "rebase-merge", "squash", or "fast-forward-only".',
            ),
          ),
        ),
        default_update_style: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'set to an update style to be used by this repository: "merge" or "rebase".',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('a short description of the repository.')),
        ),
        enable_prune: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'enable prune - remove obsolete remote-tracking references when mirroring',
            ),
          ),
        ),
        external_tracker: v.optional(ExternalTrackerSchema),
        external_wiki: v.optional(ExternalWikiSchema),
        has_actions: v.optional(
          v.pipe(
            v.boolean(),
            v.description('either `true` to enable actions unit, or `false` to disable them.'),
          ),
        ),
        has_code: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'either `true` to enable code for this repository or `false` to disable it.',
            ),
          ),
        ),
        has_issues: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'either `true` to enable issues for this repository or `false` to disable them.',
            ),
          ),
        ),
        has_packages: v.optional(
          v.pipe(
            v.boolean(),
            v.description('either `true` to enable packages unit, or `false` to disable them.'),
          ),
        ),
        has_projects: v.optional(
          v.pipe(
            v.boolean(),
            v.description('either `true` to enable project unit, or `false` to disable them.'),
          ),
        ),
        has_pull_requests: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'either `true` to allow pull requests, or `false` to prevent pull request.',
            ),
          ),
        ),
        has_releases: v.optional(
          v.pipe(
            v.boolean(),
            v.description('either `true` to enable releases unit, or `false` to disable them.'),
          ),
        ),
        has_wiki: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'either `true` to enable the wiki for this repository or `false` to disable it.',
            ),
          ),
        ),
        ignore_whitespace_conflicts: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'either `true` to ignore whitespace for conflicts, or `false` to not ignore whitespace.',
            ),
          ),
        ),
        internal_tracker: v.optional(InternalTrackerSchema),
        mirror_interval: v.optional(
          v.pipe(
            v.string(),
            v.description('set to a string like `8h30m0s` to set the mirror interval time'),
          ),
        ),
        mirror_password: v.optional(
          v.pipe(
            v.string(),
            v.description('authentication password for the remote repository (mirrors)'),
          ),
        ),
        mirror_token: v.optional(
          v.pipe(
            v.string(),
            v.description('authentication token for the remote repository (mirrors)'),
          ),
        ),
        mirror_username: v.optional(
          v.pipe(
            v.string(),
            v.description('authentication username for the remote repository (mirrors)'),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('name of the repository'))),
        private: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'either `true` to make the repository private or `false` to make it public.\nNote: you will get a 422 error if the organization restricts changing repository visibility to organization\nowners and a non-owner tries to change the value of private.',
            ),
          ),
        ),
        projects_mode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '`repo` to only allow repo-level projects, `owner` to only allow owner projects, `all` to allow both.',
            ),
          ),
        ),
        pull_requests_creation_restriction: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'who is allowed to create pull requests: "reader" (default, any user with read access), "member" (must be a collaborator with read access) or "writer" (must be a collaborator with write access).',
            ),
          ),
        ),
        squash_merge_commit_message: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'set the default squash merge commit message body: "PR_BODY", "COMMIT_MESSAGES", or "BLANK".',
            ),
          ),
        ),
        template: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'either `true` to make this repository a template or `false` to make it a normal repository',
            ),
          ),
        ),
        website: v.optional(
          v.pipe(v.string(), v.description('a URL with more information about the repository.')),
        ),
      }),
    )
    .output(RepositorySchema),
  getReposOwnerRepoActionsArtifacts: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/actions/artifacts',
      tags: ['repository'],
      summary: 'Lists all artifacts for a repository',
      successDescription: 'ArtifactsList',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), name: v.optional(v.string()) }))
    .output(ActionArtifactsResponseSchema),
  getReposOwnerRepoActionsArtifactsArtifactId: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/actions/artifacts/{artifact_id}',
      tags: ['repository'],
      summary: 'Gets a specific artifact for a workflow run',
      successDescription: 'Artifact',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), artifact_id: v.string() }))
    .output(ActionArtifactSchema),
  deleteReposOwnerRepoActionsArtifactsArtifactId: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/actions/artifacts/{artifact_id}',
      tags: ['repository'],
      summary: 'Deletes a specific artifact for a workflow run',
      successStatus: 204,
    })
    .input(v.object({ owner: v.string(), repo: v.string(), artifact_id: v.string() })),
  getReposOwnerRepoActionsArtifactsArtifactIdZip: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/actions/artifacts/{artifact_id}/zip',
      tags: ['repository'],
      summary: 'Downloads a specific artifact for a workflow run redirects to blob url',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), artifact_id: v.string() })),
  getReposOwnerRepoActionsJobs: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/actions/jobs',
      tags: ['repository'],
      summary: 'Lists all jobs for a repository',
      successDescription: 'WorkflowJobsList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        status: v.optional(v.string()),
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
        sort: v.optional(v.string()),
        order: v.optional(v.string()),
      }),
    )
    .output(ActionWorkflowJobsResponseSchema),
  getReposOwnerRepoActionsJobsJobId: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/actions/jobs/{job_id}',
      tags: ['repository'],
      summary: 'Gets a specific workflow job for a workflow run',
      successDescription: 'WorkflowJob',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), job_id: v.string() }))
    .output(ActionWorkflowJobSchema),
  getReposOwnerRepoActionsJobsJobIdLogs: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/actions/jobs/{job_id}/logs',
      tags: ['repository'],
      summary: 'Downloads the job logs for a workflow run',
      successDescription: 'output blob content',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        job_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  getReposOwnerRepoActionsRunners: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/actions/runners',
      tags: ['repository'],
      summary: 'Get repo-level runners',
      successDescription: 'RunnerList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        disabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ActionRunnersResponseSchema),
  postReposOwnerRepoActionsRunnersRegistrationToken: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/actions/runners/registration-token',
      tags: ['repository'],
      summary: "Get a repository's actions runner registration token",
      successDescription: 'RegistrationToken is response related to registration token',
    })
    .input(v.object({ owner: v.string(), repo: v.string() })),
  getReposOwnerRepoActionsRunnersRunnerId: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/actions/runners/{runner_id}',
      tags: ['repository'],
      summary: 'Get a repo-level runner',
      successDescription: 'Runner',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), runner_id: v.string() }))
    .output(ActionRunnerSchema),
  deleteReposOwnerRepoActionsRunnersRunnerId: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/actions/runners/{runner_id}',
      tags: ['repository'],
      summary: 'Delete a repo-level runner',
      successStatus: 204,
      successDescription: 'runner has been deleted',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), runner_id: v.string() })),
  patchReposOwnerRepoActionsRunnersRunnerId: oc
    .route({
      method: 'PATCH',
      path: '/repos/{owner}/{repo}/actions/runners/{runner_id}',
      tags: ['repository'],
      summary: 'Update a repo-level runner',
      successDescription: 'Runner',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        runner_id: v.string(),
        disabled: v.boolean(),
      }),
    )
    .output(ActionRunnerSchema),
  getReposOwnerRepoActionsRuns: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/actions/runs',
      tags: ['repository'],
      summary: 'Lists all runs for a repository run',
      successDescription: 'WorkflowRunsList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        event: v.optional(v.string()),
        branch: v.optional(v.string()),
        status: v.optional(v.string()),
        actor: v.optional(v.string()),
        head_sha: v.optional(v.string()),
        exclude_pull_requests: v.optional(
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
    .output(ActionWorkflowRunsResponseSchema),
  getReposOwnerRepoActionsRunsRun: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/actions/runs/{run}',
      tags: ['repository'],
      summary: 'Gets a specific workflow run',
      successDescription: 'WorkflowRun',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        run: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ActionWorkflowRunSchema),
  deleteReposOwnerRepoActionsRunsRun: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/actions/runs/{run}',
      tags: ['repository'],
      summary: 'Delete a workflow run',
      successStatus: 204,
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        run: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  postReposOwnerRepoActionsRunsRunApprove: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/actions/runs/{run}/approve',
      tags: ['repository'],
      summary: 'Approve a workflow run that requires approval',
      successDescription: 'WorkflowRun',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        run: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ActionWorkflowRunSchema),
  getReposOwnerRepoActionsRunsRunArtifacts: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/actions/runs/{run}/artifacts',
      tags: ['repository'],
      summary: 'Lists all artifacts for a repository run',
      successDescription: 'ArtifactsList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        run: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        name: v.optional(v.string()),
      }),
    )
    .output(ActionArtifactsResponseSchema),
  getReposOwnerRepoActionsRunsRunAttemptsAttempt: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/actions/runs/{run}/attempts/{attempt}',
      tags: ['repository'],
      summary: 'Gets a specific workflow run attempt',
      successDescription: 'WorkflowRun',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        run: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        attempt: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ActionWorkflowRunSchema),
  getReposOwnerRepoActionsRunsRunAttemptsAttemptJobs: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/actions/runs/{run}/attempts/{attempt}/jobs',
      tags: ['repository'],
      summary: 'Lists all jobs for a workflow run attempt',
      successDescription: 'WorkflowJobsList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        run: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        attempt: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        status: v.optional(v.string()),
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
    .output(ActionWorkflowJobsResponseSchema),
  postReposOwnerRepoActionsRunsRunCancel: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/actions/runs/{run}/cancel',
      tags: ['repository'],
      summary: 'Cancel a workflow run and its jobs',
      successDescription: 'WorkflowRun',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        run: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ActionWorkflowRunSchema),
  postReposOwnerRepoActionsRunsRunForceCancel: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/actions/runs/{run}/force-cancel',
      tags: ['repository'],
      summary: 'Force-cancel a workflow run',
      description:
        'Cancels a workflow run without waiting for its runners to acknowledge the cancellation.\nThe jobs are marked cancelled at once and anything a runner reports for them afterwards is discarded.\nOnly use this endpoint when the workflow run does not respond to `POST /repos/{owner}/{repo}/actions/runs/{run}/cancel`.\n',
      successDescription: 'WorkflowRun',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        run: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ActionWorkflowRunSchema),
  getReposOwnerRepoActionsRunsRunJobs: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/actions/runs/{run}/jobs',
      tags: ['repository'],
      summary: 'Lists all jobs for a workflow run',
      successDescription: 'WorkflowJobsList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        run: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        status: v.optional(v.string()),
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
        sort: v.optional(v.string()),
        order: v.optional(v.string()),
      }),
    )
    .output(ActionWorkflowJobsResponseSchema),
  postReposOwnerRepoActionsRunsRunJobsJobIdRerun: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/actions/runs/{run}/jobs/{job_id}/rerun',
      tags: ['repository'],
      summary: 'Reruns a specific workflow job in a run',
      successStatus: 201,
      successDescription: 'WorkflowJob',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        run: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        job_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ActionWorkflowJobSchema),
  getReposOwnerRepoActionsRunsRunLogs: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/actions/runs/{run}/logs',
      tags: ['repository'],
      summary: 'Download workflow run logs as archive',
      successDescription: 'Logs archive',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        run: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  postReposOwnerRepoActionsRunsRunRerun: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/actions/runs/{run}/rerun',
      tags: ['repository'],
      summary: 'Reruns an entire workflow run',
      successStatus: 201,
      successDescription: 'WorkflowRun',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        run: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ActionWorkflowRunSchema),
  postReposOwnerRepoActionsRunsRunRerunFailedJobs: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/actions/runs/{run}/rerun-failed-jobs',
      tags: ['repository'],
      summary: 'Reruns all failed jobs in a workflow run',
      successStatus: 201,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        run: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  getReposOwnerRepoActionsSecrets: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/actions/secrets',
      tags: ['repository'],
      summary: "List a repo's actions secrets",
      successDescription: 'SecretList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
    .output(v.array(SecretSchema)),
  putReposOwnerRepoActionsSecretsSecretname: oc
    .route({
      method: 'PUT',
      path: '/repos/{owner}/{repo}/actions/secrets/{secretname}',
      tags: ['repository'],
      summary: 'Create or Update a secret value in a repository',
      successStatus: 201,
      successDescription: 'response when creating a secret',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        secretname: v.string(),
        data: v.pipe(v.string(), v.description('Data of the secret to update')),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of the secret to update')),
        ),
      }),
    ),
  deleteReposOwnerRepoActionsSecretsSecretname: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/actions/secrets/{secretname}',
      tags: ['repository'],
      summary: 'Delete a secret in a repository',
      successStatus: 204,
      successDescription: 'delete one secret of the repository',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), secretname: v.string() })),
  getReposOwnerRepoActionsTasks: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/actions/tasks',
      tags: ['repository'],
      summary: "List a repository's action tasks",
      successDescription: 'TasksList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
    .output(ActionTaskResponseSchema),
  getReposOwnerRepoActionsVariables: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/actions/variables',
      tags: ['repository'],
      summary: 'Get repo-level variables list',
      successDescription: 'VariableList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
    .output(v.array(ActionVariableSchema)),
  getReposOwnerRepoActionsVariablesVariablename: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/actions/variables/{variablename}',
      tags: ['repository'],
      summary: 'Get a repo-level variable',
      successDescription: 'ActionVariable',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), variablename: v.string() }))
    .output(ActionVariableSchema),
  postReposOwnerRepoActionsVariablesVariablename: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/actions/variables/{variablename}',
      tags: ['repository'],
      summary: 'Create a repo-level variable',
      successStatus: 201,
      successDescription: 'response when creating a repo-level variable',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        variablename: v.string(),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of the variable to create')),
        ),
        value: v.pipe(v.string(), v.description('Value of the variable to create')),
      }),
    ),
  putReposOwnerRepoActionsVariablesVariablename: oc
    .route({
      method: 'PUT',
      path: '/repos/{owner}/{repo}/actions/variables/{variablename}',
      tags: ['repository'],
      summary: 'Update a repo-level variable',
      successStatus: 201,
      successDescription: 'response when updating a repo-level variable',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        variablename: v.string(),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of the variable to update')),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "New name for the variable. If the field is empty, the variable name won't be updated.",
            ),
          ),
        ),
        value: v.pipe(v.string(), v.description('Value of the variable to update')),
      }),
    ),
  deleteReposOwnerRepoActionsVariablesVariablename: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/actions/variables/{variablename}',
      tags: ['repository'],
      summary: 'Delete a repo-level variable',
      successDescription: 'ActionVariable',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), variablename: v.string() }))
    .output(ActionVariableSchema),
  getReposOwnerRepoActionsWorkflows: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/actions/workflows',
      tags: ['repository'],
      summary: 'List repository workflows',
      successDescription: 'ActionWorkflowList',
    })
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(ActionWorkflowResponseSchema),
  getReposOwnerRepoActionsWorkflowsWorkflowId: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/actions/workflows/{workflow_id}',
      tags: ['repository'],
      summary: 'Get a workflow',
      successDescription: 'ActionWorkflow',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), workflow_id: v.string() }))
    .output(ActionWorkflowSchema),
  putReposOwnerRepoActionsWorkflowsWorkflowIdDisable: oc
    .route({
      method: 'PUT',
      path: '/repos/{owner}/{repo}/actions/workflows/{workflow_id}/disable',
      tags: ['repository'],
      summary: 'Disable a workflow',
      successStatus: 204,
    })
    .input(v.object({ owner: v.string(), repo: v.string(), workflow_id: v.string() })),
  postReposOwnerRepoActionsWorkflowsWorkflowIdDispatches: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/actions/workflows/{workflow_id}/dispatches',
      tags: ['repository'],
      summary: 'Create a workflow dispatch event',
      successDescription: 'RunDetails',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        workflow_id: v.string(),
        return_run_details: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        scoped_workflow_source_repo_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        inputs: v.optional(v.record(v.string(), v.string())),
        ref: v.pipe(v.string(), v.metadata({ examples: ['refs/heads/main'] })),
      }),
    )
    .output(RunDetailsSchema),
  putReposOwnerRepoActionsWorkflowsWorkflowIdEnable: oc
    .route({
      method: 'PUT',
      path: '/repos/{owner}/{repo}/actions/workflows/{workflow_id}/enable',
      tags: ['repository'],
      summary: 'Enable a workflow',
      successStatus: 204,
    })
    .input(v.object({ owner: v.string(), repo: v.string(), workflow_id: v.string() })),
  getReposOwnerRepoActionsWorkflowsWorkflowIdRuns: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/actions/workflows/{workflow_id}/runs',
      tags: ['repository'],
      summary: 'List runs for a workflow',
      successDescription: 'WorkflowRunsList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        workflow_id: v.string(),
        event: v.optional(v.string()),
        branch: v.optional(v.string()),
        status: v.optional(v.string()),
        actor: v.optional(v.string()),
        head_sha: v.optional(v.string()),
        exclude_pull_requests: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        scoped_workflow_source_repo_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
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
    .output(ActionWorkflowRunsResponseSchema),
  getReposOwnerRepoActivitiesFeeds: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/activities/feeds',
      tags: ['repository'],
      summary: "List a repository's activity feeds",
      successDescription: 'ActivityFeedsList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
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
    .output(v.array(ActivitySchema)),
  getReposOwnerRepoArchiveArchive: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/archive/{archive}',
      tags: ['repository'],
      summary: 'Get an archive of a repository',
      successDescription: 'success',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        archive: v.string(),
        path: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
  getReposOwnerRepoAssignees: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/assignees',
      tags: ['repository'],
      summary: 'Return all users that have write access and can be assigned to issues',
      successDescription: 'UserList',
    })
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(v.array(UserSchema)),
  getReposOwnerRepoAssigneesAssignee: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/assignees/{assignee}',
      tags: ['repository'],
      summary: 'Check if a user can be assigned to issues in a repository',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), assignee: v.string() })),
  postReposOwnerRepoAvatar: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/avatar',
      tags: ['repository'],
      summary: 'Update avatar',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        image: v.optional(v.pipe(v.string(), v.description('image must be base64 encoded'))),
      }),
    ),
  deleteReposOwnerRepoAvatar: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/avatar',
      tags: ['repository'],
      summary: 'Delete avatar',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ owner: v.string(), repo: v.string() })),
  getReposOwnerRepoBranchProtections: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/branch_protections',
      tags: ['repository'],
      summary: 'List branch protections for a repository',
      successDescription: 'BranchProtectionList',
    })
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(v.array(BranchProtectionSchema)),
  postReposOwnerRepoBranchProtections: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/branch_protections',
      tags: ['repository'],
      summary: 'Create a branch protections for a repository',
      successStatus: 201,
      successDescription: 'BranchProtection',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        approvals_whitelist_teams: v.optional(v.array(v.string())),
        approvals_whitelist_username: v.optional(v.array(v.string())),
        block_admin_merge_override: v.optional(v.boolean()),
        block_on_codeowner_reviews: v.optional(v.boolean()),
        block_on_official_review_requests: v.optional(v.boolean()),
        block_on_outdated_branch: v.optional(v.boolean()),
        block_on_rejected_reviews: v.optional(v.boolean()),
        branch_name: v.optional(v.string()),
        bypass_allowlist_teams: v.optional(v.array(v.string())),
        bypass_allowlist_usernames: v.optional(v.array(v.string())),
        deletion_allowlist_teams: v.optional(v.array(v.string())),
        deletion_allowlist_usernames: v.optional(v.array(v.string())),
        dismiss_stale_approvals: v.optional(v.boolean()),
        enable_approvals_whitelist: v.optional(v.boolean()),
        enable_bypass_allowlist: v.optional(v.boolean()),
        enable_deletion: v.optional(v.boolean()),
        enable_deletion_allowlist: v.optional(v.boolean()),
        enable_force_push: v.optional(v.boolean()),
        enable_force_push_allowlist: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'EnableForcePushAllowlist only takes effect when enable_force_push is true',
            ),
          ),
        ),
        enable_merge_whitelist: v.optional(v.boolean()),
        enable_push: v.optional(v.boolean()),
        enable_push_whitelist: v.optional(v.boolean()),
        enable_status_check: v.optional(v.boolean()),
        force_push_allowlist_deploy_keys: v.optional(v.boolean()),
        force_push_allowlist_teams: v.optional(v.array(v.string())),
        force_push_allowlist_usernames: v.optional(v.array(v.string())),
        ignore_stale_approvals: v.optional(v.boolean()),
        merge_queue: v.optional(BranchProtectionMergeQueueOptionSchema),
        merge_whitelist_teams: v.optional(v.array(v.string())),
        merge_whitelist_usernames: v.optional(v.array(v.string())),
        priority: v.optional(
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
        protected_file_patterns: v.optional(v.string()),
        push_whitelist_deploy_keys: v.optional(v.boolean()),
        push_whitelist_teams: v.optional(v.array(v.string())),
        push_whitelist_usernames: v.optional(v.array(v.string())),
        require_merge_queue: v.optional(v.boolean()),
        require_signed_commits: v.optional(v.boolean()),
        required_approvals: v.optional(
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
        rule_name: v.optional(v.string()),
        status_check_contexts: v.optional(v.array(v.string())),
        unprotected_file_patterns: v.optional(v.string()),
      }),
    )
    .output(BranchProtectionSchema),
  postReposOwnerRepoBranchProtectionsPriority: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/branch_protections/priority',
      tags: ['repository'],
      summary: 'Update the priorities of branch protections for a repository.',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        ids: v.optional(
          v.array(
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
      }),
    ),
  getReposOwnerRepoBranchProtectionsName: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/branch_protections/{name}',
      tags: ['repository'],
      summary: 'Get a specific branch protection for the repository',
      successDescription: 'BranchProtection',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), name: v.string() }))
    .output(BranchProtectionSchema),
  deleteReposOwnerRepoBranchProtectionsName: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/branch_protections/{name}',
      tags: ['repository'],
      summary: 'Delete a specific branch protection for the repository',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), name: v.string() })),
  patchReposOwnerRepoBranchProtectionsName: oc
    .route({
      method: 'PATCH',
      path: '/repos/{owner}/{repo}/branch_protections/{name}',
      tags: ['repository'],
      summary:
        'Edit a branch protections for a repository. Only fields that are set will be changed',
      successDescription: 'BranchProtection',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        name: v.string(),
        approvals_whitelist_teams: v.optional(v.array(v.string())),
        approvals_whitelist_username: v.optional(v.array(v.string())),
        block_admin_merge_override: v.optional(v.boolean()),
        block_on_codeowner_reviews: v.optional(v.boolean()),
        block_on_official_review_requests: v.optional(v.boolean()),
        block_on_outdated_branch: v.optional(v.boolean()),
        block_on_rejected_reviews: v.optional(v.boolean()),
        bypass_allowlist_teams: v.optional(v.array(v.string())),
        bypass_allowlist_usernames: v.optional(v.array(v.string())),
        deletion_allowlist_teams: v.optional(v.array(v.string())),
        deletion_allowlist_usernames: v.optional(v.array(v.string())),
        dismiss_stale_approvals: v.optional(v.boolean()),
        enable_approvals_whitelist: v.optional(v.boolean()),
        enable_bypass_allowlist: v.optional(v.boolean()),
        enable_deletion: v.optional(v.boolean()),
        enable_deletion_allowlist: v.optional(v.boolean()),
        enable_force_push: v.optional(v.boolean()),
        enable_force_push_allowlist: v.optional(v.boolean()),
        enable_merge_whitelist: v.optional(v.boolean()),
        enable_push: v.optional(v.boolean()),
        enable_push_whitelist: v.optional(v.boolean()),
        enable_status_check: v.optional(v.boolean()),
        force_push_allowlist_deploy_keys: v.optional(v.boolean()),
        force_push_allowlist_teams: v.optional(v.array(v.string())),
        force_push_allowlist_usernames: v.optional(v.array(v.string())),
        ignore_stale_approvals: v.optional(v.boolean()),
        merge_queue: v.optional(BranchProtectionMergeQueueOptionSchema),
        merge_whitelist_teams: v.optional(v.array(v.string())),
        merge_whitelist_usernames: v.optional(v.array(v.string())),
        priority: v.optional(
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
        protected_file_patterns: v.optional(v.string()),
        push_whitelist_deploy_keys: v.optional(v.boolean()),
        push_whitelist_teams: v.optional(v.array(v.string())),
        push_whitelist_usernames: v.optional(v.array(v.string())),
        require_merge_queue: v.optional(v.boolean()),
        require_signed_commits: v.optional(v.boolean()),
        required_approvals: v.optional(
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
        status_check_contexts: v.optional(v.array(v.string())),
        unprotected_file_patterns: v.optional(v.string()),
      }),
    )
    .output(BranchProtectionSchema),
  getReposOwnerRepoBranches: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/branches',
      tags: ['repository'],
      summary: "List a repository's branches",
      successDescription: 'BranchList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
        q: v.optional(v.string()),
      }),
    )
    .output(v.array(BranchSchema)),
  postReposOwnerRepoBranches: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/branches',
      tags: ['repository'],
      summary: 'Create a branch',
      successStatus: 201,
      successDescription: 'Branch',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        new_branch_name: v.pipe(v.string(), v.description('Name of the branch to create')),
        old_branch_name: v.optional(
          v.pipe(v.string(), v.description('Name of the old branch to create from')),
        ),
        old_ref_name: v.optional(
          v.pipe(v.string(), v.description('Name of the old branch/tag/commit to create from')),
        ),
      }),
    )
    .output(BranchSchema),
  getReposOwnerRepoBranchesBranch: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/branches/{branch}',
      tags: ['repository'],
      summary:
        'Retrieve a specific branch from a repository, including its effective branch protection',
      successDescription: 'Branch',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), branch: v.string() }))
    .output(BranchSchema),
  putReposOwnerRepoBranchesBranch: oc
    .route({
      method: 'PUT',
      path: '/repos/{owner}/{repo}/branches/{branch}',
      tags: ['repository'],
      summary: 'Update a branch reference to a new commit',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        branch: v.string(),
        force: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Force update even if the change is not a fast-forward'),
          ),
        ),
        new_commit_id: v.pipe(
          v.string(),
          v.description('New commit SHA (or any ref) the branch should point to'),
        ),
        old_commit_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Expected old commit SHA of the branch; if provided it must match the current tip',
            ),
          ),
        ),
      }),
    ),
  deleteReposOwnerRepoBranchesBranch: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/branches/{branch}',
      tags: ['repository'],
      summary: 'Delete a specific branch from a repository',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), branch: v.string() })),
  patchReposOwnerRepoBranchesBranch: oc
    .route({
      method: 'PATCH',
      path: '/repos/{owner}/{repo}/branches/{branch}',
      tags: ['repository'],
      summary: 'Rename a branch',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        branch: v.string(),
        name: v.pipe(v.string(), v.description('New branch name')),
      }),
    ),
  getReposOwnerRepoCodeSearch: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/code/search',
      tags: ['repository'],
      summary: 'Search the code of a repository',
      description:
        'The files of the ref are searched with git grep, which returns at most 50 files. The result window is limited to 1000 files (page * limit).',
      successDescription: 'CodeSearchResults',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        q: v.string(),
        ref: v.optional(v.string()),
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
    .output(CodeSearchResultsSchema),
  getReposOwnerRepoCollaborators: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/collaborators',
      tags: ['repository'],
      summary: "List a repository's collaborators",
      successDescription: 'UserList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
    .output(v.array(UserSchema)),
  getReposOwnerRepoCollaboratorsCollaborator: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/collaborators/{collaborator}',
      tags: ['repository'],
      summary: 'Check if a user is a collaborator of a repository',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), collaborator: v.string() })),
  putReposOwnerRepoCollaboratorsCollaborator: oc
    .route({
      method: 'PUT',
      path: '/repos/{owner}/{repo}/collaborators/{collaborator}',
      tags: ['repository'],
      summary: 'Add or Update a collaborator to a repository',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        collaborator: v.string(),
        permission: v.optional(
          v.pipe(
            RepoWritePermissionSchema,
            v.description('Permission level to grant the collaborator'),
          ),
        ),
      }),
    ),
  deleteReposOwnerRepoCollaboratorsCollaborator: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/collaborators/{collaborator}',
      tags: ['repository'],
      summary: 'Delete a collaborator from a repository',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), collaborator: v.string() })),
  getReposOwnerRepoCollaboratorsCollaboratorPermission: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/collaborators/{collaborator}/permission',
      tags: ['repository'],
      summary: 'Get repository permissions for a user',
      successDescription: 'RepoCollaboratorPermission',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), collaborator: v.string() }))
    .output(RepoCollaboratorPermissionSchema),
  getReposOwnerRepoCommits: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/commits',
      tags: ['repository'],
      summary: 'Get a list of all commits from a repository',
      successDescription: 'CommitList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        sha: v.optional(v.string()),
        path: v.optional(v.string()),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        stat: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        verification: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        files: v.optional(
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
        not: v.optional(v.string()),
      }),
    )
    .output(v.array(CommitSchema)),
  getReposOwnerRepoCommitsRefStatus: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/commits/{ref}/status',
      tags: ['repository'],
      summary: "Get a commit's combined status, by branch/tag/commit reference",
      successDescription: 'CombinedStatus',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        ref: v.string(),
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
    .output(CombinedStatusSchema),
  getReposOwnerRepoCommitsRefStatuses: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/commits/{ref}/statuses',
      tags: ['repository'],
      summary: "Get a commit's statuses, by branch/tag/commit reference",
      successDescription: 'CommitStatusList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        ref: v.string(),
        sort: v.optional(
          v.picklist(['oldest', 'recentupdate', 'leastupdate', 'leastindex', 'highestindex']),
        ),
        state: v.optional(v.picklist(['pending', 'success', 'error', 'failure', 'warning'])),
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
    .output(v.array(CommitStatusSchema)),
  getReposOwnerRepoCommitsShaPull: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/commits/{sha}/pull',
      tags: ['repository'],
      summary: 'Get the merged pull request of the commit',
      successDescription: 'PullRequest',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), sha: v.string() }))
    .output(PullRequestSchema),
  getReposOwnerRepoCompareBasehead: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/compare/{basehead}',
      tags: ['repository'],
      summary: 'Get commit comparison information',
      description:
        'By default returns JSON commit comparison information. The raw diff or patch can be\nrequested with the `output` query parameter set to `diff` or `patch` respectively.\n',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        basehead: v.string(),
        output: v.optional(v.picklist(['diff', 'patch'])),
        verification: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        files: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(CompareSchema),
  getReposOwnerRepoContents: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/contents',
      tags: ['repository'],
      summary: 'Gets the metadata of all the entries of the root dir.',
      description:
        'This API follows GitHub\'s design, and it is not easy to use. Recommend users to use our "contents-ext" API instead.',
      successDescription: 'ContentsListResponse',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), ref: v.optional(v.string()) }))
    .output(v.array(ContentsResponseSchema)),
  postReposOwnerRepoContents: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/contents',
      tags: ['repository'],
      summary: 'Modify multiple files in a repository',
      successStatus: 201,
      successDescription: 'FilesResponse',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        author: v.optional(IdentitySchema),
        branch: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
            ),
          ),
        ),
        committer: v.optional(IdentitySchema),
        dates: v.optional(CommitDateOptionsSchema),
        files: v.pipe(v.array(ChangeFileOperationSchema), v.description('list of file operations')),
        force_push: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'force_push (optional) will do a force-push if the new branch already exists',
            ),
          ),
        ),
        message: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
            ),
          ),
        ),
        new_branch: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
            ),
          ),
        ),
        signoff: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
            ),
          ),
        ),
      }),
    )
    .output(FilesResponseSchema),
  getReposOwnerRepoContentsExtFilepath: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/contents-ext/{filepath}',
      tags: ['repository'],
      summary:
        'The extended "contents" API, to get file metadata and/or content, or list a directory.',
      description:
        'It guarantees that only one of the response fields is set if the request succeeds. Users can pass "includes=file_content" or "includes=lfs_metadata" to retrieve more fields. "includes=file_content" only works for single file, if you need to retrieve file contents in batch, use "file-contents" API after listing the directory.',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        filepath: v.string(),
        ref: v.optional(v.string()),
        includes: v.optional(v.string()),
      }),
    )
    .output(ContentsExtResponseSchema),
  getReposOwnerRepoContentsFilepath: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/contents/{filepath}',
      tags: ['repository'],
      summary:
        'Gets the metadata and contents (if a file) of an entry in a repository, or a list of entries if a dir.',
      description:
        'This API follows GitHub\'s design, and it is not easy to use. Recommend users to use the "contents-ext" API instead.',
      successDescription: 'ContentsResponse',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        filepath: v.string(),
        ref: v.optional(v.string()),
      }),
    )
    .output(ContentsResponseSchema),
  postReposOwnerRepoContentsFilepath: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/contents/{filepath}',
      tags: ['repository'],
      summary: 'Create a file in a repository',
      successStatus: 201,
      successDescription: 'FileResponse',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        filepath: v.string(),
        author: v.optional(IdentitySchema),
        branch: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
            ),
          ),
        ),
        committer: v.optional(IdentitySchema),
        content: v.pipe(v.string(), v.description('content must be base64 encoded')),
        dates: v.optional(CommitDateOptionsSchema),
        force_push: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'force_push (optional) will do a force-push if the new branch already exists',
            ),
          ),
        ),
        message: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
            ),
          ),
        ),
        new_branch: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
            ),
          ),
        ),
        signoff: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
            ),
          ),
        ),
      }),
    )
    .output(FileResponseSchema),
  putReposOwnerRepoContentsFilepath: oc
    .route({
      method: 'PUT',
      path: '/repos/{owner}/{repo}/contents/{filepath}',
      tags: ['repository'],
      summary: 'Update a file in a repository if SHA is set, or create the file if SHA is not set',
      successDescription: 'FileResponse',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        filepath: v.string(),
        author: v.optional(IdentitySchema),
        branch: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
            ),
          ),
        ),
        committer: v.optional(IdentitySchema),
        content: v.pipe(v.string(), v.description('content must be base64 encoded')),
        dates: v.optional(CommitDateOptionsSchema),
        force_push: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'force_push (optional) will do a force-push if the new branch already exists',
            ),
          ),
        ),
        from_path: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'from_path (optional) is the path of the original file which will be moved/renamed to the path in the URL',
            ),
          ),
        ),
        message: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
            ),
          ),
        ),
        new_branch: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
            ),
          ),
        ),
        sha: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'the blob ID (SHA) for the file that already exists to update, or leave it empty to create a new file',
            ),
          ),
        ),
        signoff: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
            ),
          ),
        ),
      }),
    )
    .output(FileResponseSchema),
  deleteReposOwnerRepoContentsFilepath: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/contents/{filepath}',
      tags: ['repository'],
      summary: 'Delete a file in a repository',
      successDescription: 'FileDeleteResponse',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        filepath: v.string(),
        author: v.optional(IdentitySchema),
        branch: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
            ),
          ),
        ),
        committer: v.optional(IdentitySchema),
        dates: v.optional(CommitDateOptionsSchema),
        force_push: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'force_push (optional) will do a force-push if the new branch already exists',
            ),
          ),
        ),
        message: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
            ),
          ),
        ),
        new_branch: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
            ),
          ),
        ),
        sha: v.pipe(v.string(), v.description('the blob ID (SHA) for the file to delete')),
        signoff: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
            ),
          ),
        ),
      }),
    )
    .output(FileDeleteResponseSchema),
  postReposOwnerRepoDiffpatch: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/diffpatch',
      tags: ['repository'],
      summary: 'Apply diff patch to repository',
      successDescription: 'FileResponse',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        author: v.optional(IdentitySchema),
        branch: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
            ),
          ),
        ),
        committer: v.optional(IdentitySchema),
        content: v.string(),
        dates: v.optional(CommitDateOptionsSchema),
        force_push: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'force_push (optional) will do a force-push if the new branch already exists',
            ),
          ),
        ),
        message: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
            ),
          ),
        ),
        new_branch: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
            ),
          ),
        ),
        signoff: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
            ),
          ),
        ),
      }),
    )
    .output(FileResponseSchema),
  getReposOwnerRepoEditorconfigFilepath: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/editorconfig/{filepath}',
      tags: ['repository'],
      summary: 'Get the EditorConfig definitions of a file in a repository',
      successDescription: 'success',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        filepath: v.string(),
        ref: v.optional(v.string()),
      }),
    ),
  getReposOwnerRepoFileContents: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/file-contents',
      tags: ['repository'],
      summary: 'Get the metadata and contents of requested files',
      description:
        'See the POST method. This GET method supports using JSON encoded request body in query parameter.',
      successDescription: 'ContentsListResponse',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        ref: v.optional(v.string()),
        body: v.string(),
      }),
    )
    .output(v.array(ContentsResponseSchema)),
  postReposOwnerRepoFileContents: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/file-contents',
      tags: ['repository'],
      summary: 'Get the metadata and contents of requested files',
      description:
        'Uses automatic pagination based on default page size and max response size and returns the maximum allowed number of files. Files which could not be retrieved are null. Files which are too large are being returned with `encoding == null`, `content == null` and `size > 0`, they can be requested separately by using the `download_url`.',
      successDescription: 'ContentsListResponse',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        ref: v.optional(v.string()),
        files: v.optional(
          v.pipe(v.array(v.string()), v.description('Files is the list of file paths to retrieve')),
        ),
      }),
    )
    .output(v.array(ContentsResponseSchema)),
  getReposOwnerRepoForks: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/forks',
      tags: ['repository'],
      summary: "List a repository's forks",
      successDescription: 'RepositoryList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
    .output(v.array(RepositorySchema)),
  postReposOwnerRepoForks: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/forks',
      tags: ['repository'],
      summary: 'Fork a repository',
      successStatus: 202,
      successDescription: 'Repository',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        name: v.optional(v.pipe(v.string(), v.description('name of the forked repository'))),
        organization: v.optional(
          v.pipe(v.string(), v.description('organization name, if forking into an organization')),
        ),
      }),
    )
    .output(RepositorySchema),
  getReposOwnerRepoGitBlobsSha: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/git/blobs/{sha}',
      tags: ['repository'],
      summary: 'Gets the blob of a repository.',
      successDescription: 'GitBlobResponse',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), sha: v.string() }))
    .output(GitBlobResponseSchema),
  getReposOwnerRepoGitCommitsSha: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/git/commits/{sha}',
      tags: ['repository'],
      summary:
        'Get a single commit from a repository, it has a GitHub-compatible alias "/repos/{owner}/{repo}/commits/{ref}"',
      successDescription: 'Commit',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        sha: v.string(),
        stat: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        verification: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        files: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(CommitSchema),
  getReposOwnerRepoGitCommitsShaDiffType: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/git/commits/{sha}.{diffType}',
      tags: ['repository'],
      summary: "Get a commit's diff or patch",
      successDescription: 'APIString is a string response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        sha: v.string(),
        diffType: v.picklist(['diff', 'patch']),
      }),
    )
    .output(v.string()),
  getReposOwnerRepoGitNotesSha: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/git/notes/{sha}',
      tags: ['repository'],
      summary: 'Get a note corresponding to a single commit from a repository',
      successDescription: 'Note',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        sha: v.string(),
        verification: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        files: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(NoteSchema),
  getReposOwnerRepoGitRefs: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/git/refs',
      tags: ['repository'],
      summary: "Get specified ref or filtered repository's refs",
      successDescription: 'ReferenceList',
    })
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(v.array(ReferenceSchema)),
  getReposOwnerRepoGitRefsRef: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/git/refs/{ref}',
      tags: ['repository'],
      summary: "Get specified ref or filtered repository's refs",
      successDescription: 'ReferenceList',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), ref: v.string() }))
    .output(v.array(ReferenceSchema)),
  getReposOwnerRepoGitTagsSha: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/git/tags/{sha}',
      tags: ['repository'],
      summary: 'Gets the tag object of an annotated tag (not lightweight tags)',
      successDescription: 'AnnotatedTag',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), sha: v.string() }))
    .output(AnnotatedTagSchema),
  getReposOwnerRepoGitTreesSha: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/git/trees/{sha}',
      tags: ['repository'],
      summary: 'Gets the tree of a repository.',
      successDescription: 'GitTreeResponse',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        sha: v.string(),
        recursive: v.optional(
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
    .output(GitTreeResponseSchema),
  getReposOwnerRepoHooks: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/hooks',
      tags: ['repository'],
      summary: 'List the hooks in a repository',
      successDescription: 'HookList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
    .output(v.array(HookSchema)),
  postReposOwnerRepoHooks: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/hooks',
      tags: ['repository'],
      summary: 'Create a hook',
      successStatus: 201,
      successDescription: 'Hook',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        active: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description('Whether the webhook should be active upon creation'),
          ),
        ),
        authorization_header: v.optional(
          v.pipe(v.string(), v.description('Authorization header to include in webhook requests')),
        ),
        branch_filter: v.optional(
          v.pipe(
            v.string(),
            v.description('Branch filter pattern to determine which branches trigger the webhook'),
          ),
        ),
        config: CreateHookOptionConfigSchema,
        events: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('List of events that will trigger this webhook'),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('Optional human-readable name for the webhook')),
        ),
        type: v.pipe(
          v.picklist([
            'dingtalk',
            'discord',
            'gitea',
            'gogs',
            'msteams',
            'slack',
            'telegram',
            'feishu',
            'wechatwork',
            'packagist',
          ]),
          v.description('The type of the webhook to create'),
        ),
      }),
    )
    .output(HookSchema),
  getReposOwnerRepoHooksGit: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/hooks/git',
      tags: ['repository'],
      summary: 'List the Git hooks in a repository',
      successDescription: 'GitHookList',
    })
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(v.array(GitHookSchema)),
  getReposOwnerRepoHooksGitId: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/hooks/git/{id}',
      tags: ['repository'],
      summary: 'Get a Git hook',
      successDescription: 'GitHook',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), id: v.string() }))
    .output(GitHookSchema),
  deleteReposOwnerRepoHooksGitId: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/hooks/git/{id}',
      tags: ['repository'],
      summary: 'Delete a Git hook in a repository',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), id: v.string() })),
  patchReposOwnerRepoHooksGitId: oc
    .route({
      method: 'PATCH',
      path: '/repos/{owner}/{repo}/hooks/git/{id}',
      tags: ['repository'],
      summary: 'Edit a Git hook in a repository',
      successDescription: 'GitHook',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.string(),
        content: v.optional(
          v.pipe(v.string(), v.description('Content is the new script content for the hook')),
        ),
      }),
    )
    .output(GitHookSchema),
  getReposOwnerRepoHooksId: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/hooks/{id}',
      tags: ['repository'],
      summary: 'Get a hook',
      successDescription: 'Hook',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(HookSchema),
  deleteReposOwnerRepoHooksId: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/hooks/{id}',
      tags: ['repository'],
      summary: 'Delete a hook in a repository',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  patchReposOwnerRepoHooksId: oc
    .route({
      method: 'PATCH',
      path: '/repos/{owner}/{repo}/hooks/{id}',
      tags: ['repository'],
      summary: 'Edit a hook in a repository',
      successDescription: 'Hook',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        active: v.optional(
          v.pipe(v.boolean(), v.description('Whether the webhook is active and will be triggered')),
        ),
        authorization_header: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Authorization header to include in webhook requests, omitted keeps the current value unless the url changes',
            ),
          ),
        ),
        branch_filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Branch filter pattern to determine which branches trigger the webhook, omitted keeps the current value',
            ),
          ),
        ),
        config: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Configuration settings for the webhook'),
          ),
        ),
        events: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of events that trigger this webhook, omitted or empty keeps the current events',
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Optional human-readable name'))),
      }),
    )
    .output(HookSchema),
  getReposOwnerRepoHooksIdDeliveries: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/hooks/{id}/deliveries',
      tags: ['repository'],
      summary: 'List the deliveries of a hook in a repository',
      successDescription: 'HookDeliveryList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
    .output(v.array(HookDeliverySchema)),
  getReposOwnerRepoHooksIdDeliveriesUuid: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/hooks/{id}/deliveries/{uuid}',
      tags: ['repository'],
      summary: 'Get a delivery of a hook in a repository',
      successDescription: 'HookDelivery',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        uuid: v.string(),
      }),
    )
    .output(HookDeliverySchema),
  postReposOwnerRepoHooksIdTests: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/hooks/{id}/tests',
      tags: ['repository'],
      summary: 'Test a push webhook',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        ref: v.optional(v.string()),
      }),
    ),
  getReposOwnerRepoIssueConfig: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/issue_config',
      tags: ['repository'],
      summary: 'Returns the issue config for a repo',
      successDescription: 'RepoIssueConfig',
    })
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(IssueConfigSchema),
  getReposOwnerRepoIssueConfigValidate: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/issue_config/validate',
      tags: ['repository'],
      summary: 'Returns the validation information for a issue config',
      successDescription: 'RepoIssueConfigValidation',
    })
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(IssueConfigValidationSchema),
  getReposOwnerRepoIssueTemplates: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/issue_templates',
      tags: ['repository'],
      summary: 'Get available issue templates for a repository',
      successDescription: 'IssueTemplates',
    })
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(v.array(IssueTemplateSchema)),
  getReposOwnerRepoIssues: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/issues',
      tags: ['issue'],
      summary: "List a repository's issues",
      successDescription: 'IssueList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        state: v.optional(v.picklist(['closed', 'open', 'all'])),
        labels: v.optional(v.string()),
        q: v.optional(v.string()),
        type: v.optional(v.picklist(['issues', 'pulls'])),
        milestones: v.optional(v.string()),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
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
        created_by: v.optional(v.string()),
        assigned_by: v.optional(v.string()),
        mentioned_by: v.optional(v.string()),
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
    .output(v.array(IssueSchema)),
  postReposOwnerRepoIssues: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/issues',
      tags: ['issue'],
      summary:
        'Create an issue. If using deadline only the date will be taken into account, and time of day ignored.',
      successStatus: 201,
      successDescription: 'Issue',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        assignee: v.optional(
          v.pipe(v.string(), v.description('deprecated'), v.metadata({ deprecated: true })),
        ),
        assignees: v.optional(v.array(v.string())),
        body: v.optional(v.string()),
        closed: v.optional(v.boolean()),
        due_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.array(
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
            v.description('list of label ids'),
          ),
        ),
        milestone: v.optional(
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
            v.description('milestone id'),
          ),
        ),
        projects: v.optional(
          v.pipe(
            v.array(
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
            v.description('list of project ids'),
          ),
        ),
        ref: v.optional(v.string()),
        title: v.string(),
      }),
    )
    .output(IssueSchema),
  getReposOwnerRepoIssuesComments: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/issues/comments',
      tags: ['issue'],
      summary: 'List all comments in a repository',
      successDescription: 'CommentList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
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
    .output(v.array(CommentSchema)),
  getReposOwnerRepoIssuesCommentsId: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/issues/comments/{id}',
      tags: ['issue'],
      summary: 'Get a comment',
      successDescription: 'Comment',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(CommentSchema),
  deleteReposOwnerRepoIssuesCommentsId: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/issues/comments/{id}',
      tags: ['issue'],
      summary: 'Delete a comment',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  patchReposOwnerRepoIssuesCommentsId: oc
    .route({
      method: 'PATCH',
      path: '/repos/{owner}/{repo}/issues/comments/{id}',
      tags: ['issue'],
      summary: 'Edit a comment',
      successDescription: 'Comment',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        body: v.pipe(v.string(), v.description('Body is the updated comment text content')),
      }),
    )
    .output(CommentSchema),
  getReposOwnerRepoIssuesCommentsIdAssets: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/issues/comments/{id}/assets',
      tags: ['issue'],
      summary: "List comment's attachments",
      successDescription: 'AttachmentList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.array(AttachmentSchema)),
  postReposOwnerRepoIssuesCommentsIdAssets: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/issues/comments/{id}/assets',
      tags: ['issue'],
      summary: 'Create a comment attachment',
      successStatus: 201,
      successDescription: 'Attachment',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        name: v.optional(v.string()),
      }),
    )
    .output(AttachmentSchema),
  getReposOwnerRepoIssuesCommentsIdAssetsAttachmentId: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/issues/comments/{id}/assets/{attachment_id}',
      tags: ['issue'],
      summary: 'Get a comment attachment',
      successDescription: 'Attachment',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        attachment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(AttachmentSchema),
  deleteReposOwnerRepoIssuesCommentsIdAssetsAttachmentId: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/issues/comments/{id}/assets/{attachment_id}',
      tags: ['issue'],
      summary: 'Delete a comment attachment',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        attachment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  patchReposOwnerRepoIssuesCommentsIdAssetsAttachmentId: oc
    .route({
      method: 'PATCH',
      path: '/repos/{owner}/{repo}/issues/comments/{id}/assets/{attachment_id}',
      tags: ['issue'],
      summary: 'Edit a comment attachment',
      successStatus: 201,
      successDescription: 'Attachment',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        attachment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('Name is the new filename for the attachment')),
        ),
      }),
    )
    .output(AttachmentSchema),
  getReposOwnerRepoIssuesCommentsIdReactions: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/issues/comments/{id}/reactions',
      tags: ['issue'],
      summary: 'Get a list of reactions from a comment of an issue',
      successDescription: 'ReactionList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.array(ReactionSchema)),
  postReposOwnerRepoIssuesCommentsIdReactions: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/issues/comments/{id}/reactions',
      tags: ['issue'],
      summary: 'Add a reaction to a comment of an issue',
      successDescription: 'Reaction',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        content: v.optional(
          v.pipe(v.string(), v.description('The reaction content (e.g., emoji or reaction type)')),
        ),
      }),
    )
    .output(ReactionSchema),
  deleteReposOwnerRepoIssuesCommentsIdReactions: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/issues/comments/{id}/reactions',
      tags: ['issue'],
      summary: 'Remove a reaction from a comment of an issue',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        content: v.optional(
          v.pipe(v.string(), v.description('The reaction content (e.g., emoji or reaction type)')),
        ),
      }),
    ),
  getReposOwnerRepoIssuesPinned: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/issues/pinned',
      tags: ['repository'],
      summary: "List a repo's pinned issues",
      successDescription: 'IssueList',
    })
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(v.array(IssueSchema)),
  getReposOwnerRepoIssuesIndex: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/issues/{index}',
      tags: ['issue'],
      summary: 'Get an issue',
      successDescription: 'Issue',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(IssueSchema),
  deleteReposOwnerRepoIssuesIndex: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/issues/{index}',
      tags: ['issue'],
      summary: 'Delete an issue',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  patchReposOwnerRepoIssuesIndex: oc
    .route({
      method: 'PATCH',
      path: '/repos/{owner}/{repo}/issues/{index}',
      tags: ['issue'],
      summary:
        'Edit an issue. If using deadline only the date will be taken into account, and time of day ignored.',
      description:
        "Pass `content_version` to enable optimistic locking on body edits.\nIf the version doesn't match the current value, the request fails with 409 Conflict.\n",
      successStatus: 201,
      successDescription: 'Issue',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        assignee: v.optional(
          v.pipe(v.string(), v.description('deprecated'), v.metadata({ deprecated: true })),
        ),
        assignees: v.optional(v.array(v.string())),
        body: v.optional(v.string()),
        content_version: v.optional(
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
              'The current version of the issue content to detect conflicts during editing',
            ),
          ),
        ),
        due_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Deadline is the updated due date for the issue, use null or empty string to remove the deadline',
            ),
          ),
        ),
        milestone: v.optional(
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
        projects: v.optional(
          v.pipe(
            v.array(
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
            v.description('list of project ids to set (replaces existing projects)'),
          ),
        ),
        ref: v.optional(v.string()),
        state: v.optional(v.string()),
        title: v.optional(v.string()),
        unset_due_date: v.optional(v.boolean()),
      }),
    )
    .output(IssueSchema),
  getReposOwnerRepoIssuesIndexAssets: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/issues/{index}/assets',
      tags: ['issue'],
      summary: "List issue's attachments",
      successDescription: 'AttachmentList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.array(AttachmentSchema)),
  postReposOwnerRepoIssuesIndexAssets: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/issues/{index}/assets',
      tags: ['issue'],
      summary: 'Create an issue attachment',
      successStatus: 201,
      successDescription: 'Attachment',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        name: v.optional(v.string()),
      }),
    )
    .output(AttachmentSchema),
  getReposOwnerRepoIssuesIndexAssetsAttachmentId: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/issues/{index}/assets/{attachment_id}',
      tags: ['issue'],
      summary: 'Get an issue attachment',
      successDescription: 'Attachment',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        attachment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(AttachmentSchema),
  deleteReposOwnerRepoIssuesIndexAssetsAttachmentId: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/issues/{index}/assets/{attachment_id}',
      tags: ['issue'],
      summary: 'Delete an issue attachment',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        attachment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  patchReposOwnerRepoIssuesIndexAssetsAttachmentId: oc
    .route({
      method: 'PATCH',
      path: '/repos/{owner}/{repo}/issues/{index}/assets/{attachment_id}',
      tags: ['issue'],
      summary: 'Edit an issue attachment',
      successStatus: 201,
      successDescription: 'Attachment',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        attachment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('Name is the new filename for the attachment')),
        ),
      }),
    )
    .output(AttachmentSchema),
  postReposOwnerRepoIssuesIndexAssignees: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/issues/{index}/assignees',
      tags: ['issue'],
      summary: 'Add assignees to an issue',
      successStatus: 201,
      successDescription: 'Issue',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        assignees: v.optional(v.array(v.string())),
      }),
    )
    .output(IssueSchema),
  deleteReposOwnerRepoIssuesIndexAssignees: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/issues/{index}/assignees',
      tags: ['issue'],
      summary: 'Remove assignees from an issue',
      successDescription: 'Issue',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        assignees: v.optional(v.array(v.string())),
      }),
    )
    .output(IssueSchema),
  getReposOwnerRepoIssuesIndexAssigneesAssignee: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/issues/{index}/assignees/{assignee}',
      tags: ['issue'],
      summary: 'Check if a user can be assigned to an issue',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        assignee: v.string(),
      }),
    ),
  getReposOwnerRepoIssuesIndexBlocks: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/issues/{index}/blocks',
      tags: ['issue'],
      summary: 'List issues that are blocked by this issue',
      successDescription: 'IssueList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.string(),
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
    .output(v.array(IssueSchema)),
  postReposOwnerRepoIssuesIndexBlocks: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/issues/{index}/blocks',
      tags: ['issue'],
      summary: 'Block the issue given in the body by the issue in path',
      successStatus: 201,
      successDescription: 'Issue',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), index: v.string() }))
    .output(IssueSchema),
  deleteReposOwnerRepoIssuesIndexBlocks: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/issues/{index}/blocks',
      tags: ['issue'],
      summary: 'Unblock the issue given in the body by the issue in path',
      successDescription: 'Issue',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), index: v.string() }))
    .output(IssueSchema),
  getReposOwnerRepoIssuesIndexComments: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/issues/{index}/comments',
      tags: ['issue'],
      summary: 'List all comments on an issue',
      successDescription: 'CommentList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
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
      }),
    )
    .output(v.array(CommentSchema)),
  postReposOwnerRepoIssuesIndexComments: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/issues/{index}/comments',
      tags: ['issue'],
      summary: 'Add a comment to an issue',
      successStatus: 201,
      successDescription: 'Comment',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        body: v.pipe(v.string(), v.description('Body is the comment text content')),
      }),
    )
    .output(CommentSchema),
  deleteReposOwnerRepoIssuesIndexCommentsId: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/issues/{index}/comments/{id}',
      tags: ['issue'],
      summary: 'Delete a comment',
      deprecated: true,
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  patchReposOwnerRepoIssuesIndexCommentsId: oc
    .route({
      method: 'PATCH',
      path: '/repos/{owner}/{repo}/issues/{index}/comments/{id}',
      tags: ['issue'],
      summary: 'Edit a comment',
      deprecated: true,
      successDescription: 'Comment',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        body: v.pipe(v.string(), v.description('Body is the updated comment text content')),
      }),
    )
    .output(CommentSchema),
  postReposOwnerRepoIssuesIndexDeadline: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/issues/{index}/deadline',
      tags: ['issue'],
      summary:
        'Set an issue deadline. If set to null, the deadline is deleted. If using deadline only the date will be taken into account, and time of day ignored.',
      successStatus: 201,
      successDescription: 'IssueDeadline',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        due_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Deadline is the updated due date for the issue or pull request, use null or empty string to remove the deadline',
            ),
          ),
        ),
      }),
    )
    .output(IssueDeadlineSchema),
  getReposOwnerRepoIssuesIndexDependencies: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/issues/{index}/dependencies',
      tags: ['issue'],
      summary: "List an issue's dependencies, i.e all issues that block this issue.",
      successDescription: 'IssueList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.string(),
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
    .output(v.array(IssueSchema)),
  postReposOwnerRepoIssuesIndexDependencies: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/issues/{index}/dependencies',
      tags: ['issue'],
      summary: 'Make the issue in the url depend on the issue in the form.',
      successStatus: 201,
      successDescription: 'Issue',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), index: v.string() }))
    .output(IssueSchema),
  deleteReposOwnerRepoIssuesIndexDependencies: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/issues/{index}/dependencies',
      tags: ['issue'],
      summary: 'Remove an issue dependency',
      successDescription: 'Issue',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), index: v.string() }))
    .output(IssueSchema),
  getReposOwnerRepoIssuesIndexLabels: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/issues/{index}/labels',
      tags: ['issue'],
      summary: "Get an issue's labels",
      successDescription: 'LabelList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.array(LabelSchema)),
  postReposOwnerRepoIssuesIndexLabels: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/issues/{index}/labels',
      tags: ['issue'],
      summary: 'Add a label to an issue',
      successDescription: 'LabelList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        labels: v.optional(
          v.pipe(
            v.array(v.any()),
            v.description(
              'Labels can be a list of integers representing label IDs\nor a list of strings representing label names.\nIf a repository label and an organization label share a name,\nthe repository label is used.',
            ),
          ),
        ),
      }),
    )
    .output(v.array(LabelSchema)),
  putReposOwnerRepoIssuesIndexLabels: oc
    .route({
      method: 'PUT',
      path: '/repos/{owner}/{repo}/issues/{index}/labels',
      tags: ['issue'],
      summary: "Replace an issue's labels",
      successDescription: 'LabelList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        labels: v.optional(
          v.pipe(
            v.array(v.any()),
            v.description(
              'Labels can be a list of integers representing label IDs\nor a list of strings representing label names.\nIf a repository label and an organization label share a name,\nthe repository label is used.',
            ),
          ),
        ),
      }),
    )
    .output(v.array(LabelSchema)),
  deleteReposOwnerRepoIssuesIndexLabels: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/issues/{index}/labels',
      tags: ['issue'],
      summary: 'Remove all labels from an issue',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  deleteReposOwnerRepoIssuesIndexLabelsId: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/issues/{index}/labels/{id}',
      tags: ['issue'],
      summary: 'Remove a label from an issue',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  putReposOwnerRepoIssuesIndexLock: oc
    .route({
      method: 'PUT',
      path: '/repos/{owner}/{repo}/issues/{index}/lock',
      tags: ['issue'],
      summary: 'Lock an issue',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lock_reason: v.optional(v.string()),
      }),
    ),
  deleteReposOwnerRepoIssuesIndexLock: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/issues/{index}/lock',
      tags: ['issue'],
      summary: 'Unlock an issue',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postReposOwnerRepoIssuesIndexPin: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/issues/{index}/pin',
      tags: ['issue'],
      summary: 'Pin an Issue',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  deleteReposOwnerRepoIssuesIndexPin: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/issues/{index}/pin',
      tags: ['issue'],
      summary: 'Unpin an Issue',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  patchReposOwnerRepoIssuesIndexPinPosition: oc
    .route({
      method: 'PATCH',
      path: '/repos/{owner}/{repo}/issues/{index}/pin/{position}',
      tags: ['issue'],
      summary: 'Moves the Pin to the given Position',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        position: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getReposOwnerRepoIssuesIndexReactions: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/issues/{index}/reactions',
      tags: ['issue'],
      summary: 'Get a list reactions of an issue',
      successDescription: 'ReactionList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
    .output(v.array(ReactionSchema)),
  postReposOwnerRepoIssuesIndexReactions: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/issues/{index}/reactions',
      tags: ['issue'],
      summary: 'Add a reaction to an issue',
      successDescription: 'Reaction',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        content: v.optional(
          v.pipe(v.string(), v.description('The reaction content (e.g., emoji or reaction type)')),
        ),
      }),
    )
    .output(ReactionSchema),
  deleteReposOwnerRepoIssuesIndexReactions: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/issues/{index}/reactions',
      tags: ['issue'],
      summary: 'Remove a reaction from an issue',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        content: v.optional(
          v.pipe(v.string(), v.description('The reaction content (e.g., emoji or reaction type)')),
        ),
      }),
    ),
  deleteReposOwnerRepoIssuesIndexStopwatchDelete: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/issues/{index}/stopwatch/delete',
      tags: ['issue'],
      summary: "Delete an issue's existing stopwatch.",
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postReposOwnerRepoIssuesIndexStopwatchStart: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/issues/{index}/stopwatch/start',
      tags: ['issue'],
      summary: 'Start stopwatch on an issue.',
      successStatus: 201,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postReposOwnerRepoIssuesIndexStopwatchStop: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/issues/{index}/stopwatch/stop',
      tags: ['issue'],
      summary: "Stop an issue's existing stopwatch.",
      successStatus: 201,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getReposOwnerRepoIssuesIndexSubscriptions: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/issues/{index}/subscriptions',
      tags: ['issue'],
      summary: 'Get users who subscribed on an issue.',
      successDescription: 'UserList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
    .output(v.array(UserSchema)),
  getReposOwnerRepoIssuesIndexSubscriptionsCheck: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/issues/{index}/subscriptions/check',
      tags: ['issue'],
      summary: 'Check if user is subscribed to an issue',
      successDescription: 'WatchInfo',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(WatchInfoSchema),
  putReposOwnerRepoIssuesIndexSubscriptionsUser: oc
    .route({
      method: 'PUT',
      path: '/repos/{owner}/{repo}/issues/{index}/subscriptions/{user}',
      tags: ['issue'],
      summary: 'Subscribe user to issue',
      successDescription: 'Already subscribed',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user: v.string(),
      }),
    ),
  deleteReposOwnerRepoIssuesIndexSubscriptionsUser: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/issues/{index}/subscriptions/{user}',
      tags: ['issue'],
      summary: 'Unsubscribe user from issue',
      successDescription: 'Already unsubscribed',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user: v.string(),
      }),
    ),
  getReposOwnerRepoIssuesIndexTimeline: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/issues/{index}/timeline',
      tags: ['issue'],
      summary: 'List all comments and events on an issue',
      successDescription: 'TimelineList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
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
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(v.array(TimelineCommentSchema)),
  getReposOwnerRepoIssuesIndexTimes: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/issues/{index}/times',
      tags: ['issue'],
      summary: "List an issue's tracked times",
      successDescription: 'TrackedTimeList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user: v.optional(v.string()),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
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
    .output(v.array(TrackedTimeSchema)),
  postReposOwnerRepoIssuesIndexTimes: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/issues/{index}/times',
      tags: ['issue'],
      summary: 'Add tracked time to a issue',
      successDescription: 'TrackedTime',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        created: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        time: v.pipe(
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
          v.description('time in seconds'),
        ),
        user_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'username of the user who spent the time working on the issue (optional)',
            ),
          ),
        ),
      }),
    )
    .output(TrackedTimeSchema),
  deleteReposOwnerRepoIssuesIndexTimes: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/issues/{index}/times',
      tags: ['issue'],
      summary: 'Reset a tracked time of an issue',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  deleteReposOwnerRepoIssuesIndexTimesId: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/issues/{index}/times/{id}',
      tags: ['issue'],
      summary: 'Delete specific tracked time',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getReposOwnerRepoKeys: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/keys',
      tags: ['repository'],
      summary: "List a repository's keys",
      successDescription: 'DeployKeyList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        key_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        fingerprint: v.optional(v.string()),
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
    .output(v.array(DeployKeySchema)),
  postReposOwnerRepoKeys: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/keys',
      tags: ['repository'],
      summary: 'Add a key to a repository',
      successStatus: 201,
      successDescription: 'DeployKey',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        key: v.pipe(v.string(), v.description('An armored SSH key to add')),
        read_only: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Describe if the key has only read access or read/write'),
          ),
        ),
        title: v.pipe(v.string(), v.description('Title of the key to add')),
      }),
    )
    .output(DeployKeySchema),
  postReposOwnerRepoKeysTokens: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/keys/tokens',
      tags: ['repository'],
      summary: 'Add a deploy token to a repository, it authenticates git over HTTPS',
      successStatus: 201,
      successDescription: 'DeployKey',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        read_only: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Describe if the token has only read access or read/write'),
          ),
        ),
        title: v.pipe(v.string(), v.description('Title of the token to add')),
      }),
    )
    .output(DeployKeySchema),
  getReposOwnerRepoKeysId: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/keys/{id}',
      tags: ['repository'],
      summary: "Get a repository's key by id",
      successDescription: 'DeployKey',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(DeployKeySchema),
  deleteReposOwnerRepoKeysId: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/keys/{id}',
      tags: ['repository'],
      summary: 'Delete a key from a repository',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getReposOwnerRepoLabels: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/labels',
      tags: ['issue'],
      summary: "Get all of a repository's labels",
      successDescription: 'LabelList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
    .output(v.array(LabelSchema)),
  postReposOwnerRepoLabels: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/labels',
      tags: ['issue'],
      summary: 'Create a label',
      successStatus: 201,
      successDescription: 'Label',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        color: v.pipe(v.string(), v.metadata({ examples: ['#00aabb'] })),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description("Description provides additional context about the label's purpose"),
          ),
        ),
        exclusive: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        is_archived: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        name: v.pipe(v.string(), v.description('Name is the display name for the new label')),
      }),
    )
    .output(LabelSchema),
  getReposOwnerRepoLabelsId: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/labels/{id}',
      tags: ['issue'],
      summary: 'Get a single label',
      successDescription: 'Label',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), id: v.string() }))
    .output(LabelSchema),
  deleteReposOwnerRepoLabelsId: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/labels/{id}',
      tags: ['issue'],
      summary: 'Delete a label',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), id: v.string() })),
  patchReposOwnerRepoLabelsId: oc
    .route({
      method: 'PATCH',
      path: '/repos/{owner}/{repo}/labels/{id}',
      tags: ['issue'],
      summary: 'Update a label',
      successDescription: 'Label',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.string(),
        color: v.optional(v.pipe(v.string(), v.metadata({ examples: ['#00aabb'] }))),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description("Description provides additional context about the label's purpose"),
          ),
        ),
        exclusive: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        is_archived: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        name: v.optional(
          v.pipe(v.string(), v.description('Name is the new display name for the label')),
        ),
      }),
    )
    .output(LabelSchema),
  getReposOwnerRepoLanguages: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/languages',
      tags: ['repository'],
      summary: 'Get languages and number of bytes of code written',
      successDescription: 'LanguageStatistics',
    })
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(
      v.record(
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
    ),
  getReposOwnerRepoLicenses: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/licenses',
      tags: ['repository'],
      summary: 'Get repo licenses',
      successDescription: 'LicensesList',
    })
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(v.array(v.string())),
  getReposOwnerRepoMediaFilepath: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/media/{filepath}',
      tags: ['repository'],
      summary: "Get a file or it's LFS object from a repository",
      successDescription: 'Returns raw file content.',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        filepath: v.string(),
        ref: v.optional(v.string()),
      }),
    ),
  getReposOwnerRepoMergeQueueBranch: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/merge-queue/{branch}',
      tags: ['repository'],
      summary: 'List the merge queue of a branch in merge order',
      successDescription: 'MergeQueueEntryList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        branch: v.string(),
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
    .output(v.array(MergeQueueEntrySchema)),
  deleteReposOwnerRepoMergeQueueBranch: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/merge-queue/{branch}',
      tags: ['repository'],
      summary: 'Remove all pull requests from the merge queue of a branch',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), branch: v.string() })),
  postReposOwnerRepoMergeUpstream: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/merge-upstream',
      tags: ['repository'],
      summary: 'Merge a branch from upstream',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        branch: v.optional(v.string()),
        ff_only: v.optional(v.boolean()),
      }),
    )
    .output(MergeUpstreamResponseSchema),
  getReposOwnerRepoMilestones: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/milestones',
      tags: ['issue'],
      summary: "Get all of a repository's opened milestones",
      successDescription: 'MilestoneList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        state: v.optional(v.string()),
        name: v.optional(v.string()),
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
    .output(v.array(MilestoneSchema)),
  postReposOwnerRepoMilestones: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/milestones',
      tags: ['issue'],
      summary: 'Create a milestone',
      successStatus: 201,
      successDescription: 'Milestone',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        description: v.optional(
          v.pipe(v.string(), v.description('Description provides details about the milestone')),
        ),
        due_on: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Deadline is the due date for the milestone'),
          ),
        ),
        state: v.optional(
          v.pipe(
            StateTypeSchema,
            v.description('State indicates the initial state of the milestone'),
          ),
        ),
        title: v.optional(
          v.pipe(v.string(), v.description('Title is the title of the new milestone')),
        ),
      }),
    )
    .output(MilestoneSchema),
  getReposOwnerRepoMilestonesId: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/milestones/{id}',
      tags: ['issue'],
      summary: 'Get a milestone',
      successDescription: 'Milestone',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), id: v.string() }))
    .output(MilestoneSchema),
  deleteReposOwnerRepoMilestonesId: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/milestones/{id}',
      tags: ['issue'],
      summary: 'Delete a milestone',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), id: v.string() })),
  patchReposOwnerRepoMilestonesId: oc
    .route({
      method: 'PATCH',
      path: '/repos/{owner}/{repo}/milestones/{id}',
      tags: ['issue'],
      summary: 'Update a milestone',
      successDescription: 'Milestone',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.string(),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Description provides updated details about the milestone'),
          ),
        ),
        due_on: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Deadline is the due date for the milestone, use null or empty string to remove the deadline',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            StateTypeSchema,
            v.description('State indicates the updated state of the milestone'),
          ),
        ),
        title: v.optional(
          v.pipe(v.string(), v.description('Title is the updated title of the milestone')),
        ),
      }),
    )
    .output(MilestoneSchema),
  postReposOwnerRepoMirrorSync: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/mirror-sync',
      tags: ['repository'],
      summary: 'Sync a mirrored repository',
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ owner: v.string(), repo: v.string() })),
  getReposOwnerRepoNewPinAllowed: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/new_pin_allowed',
      tags: ['repository'],
      summary: 'Returns if new Issue Pins are allowed',
      successDescription: 'RepoNewIssuePinsAllowed',
    })
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(NewIssuePinsAllowedSchema),
  getReposOwnerRepoNotifications: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/notifications',
      tags: ['notification'],
      summary: "List users's notification threads on a specific repo",
      successDescription: 'NotificationThreadList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        all: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'status-types': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'subject-type': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['issue', 'pull', 'commit', 'repository'])),
          ),
        ),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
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
    .output(v.array(NotificationThreadSchema)),
  putReposOwnerRepoNotifications: oc
    .route({
      method: 'PUT',
      path: '/repos/{owner}/{repo}/notifications',
      tags: ['notification'],
      summary: 'Mark notification threads as read, pinned or unread on a specific repo',
      successStatus: 205,
      successDescription: 'NotificationThreadList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        all: v.optional(v.string()),
        'status-types': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'to-status': v.optional(v.string()),
        last_read_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    )
    .output(v.array(NotificationThreadSchema)),
  getReposOwnerRepoProjects: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/projects',
      tags: ['repository'],
      summary: "List a repository's projects",
      successDescription: 'ProjectList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        state: v.optional(v.optional(v.picklist(['open', 'closed', 'all']), 'open')),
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
    .output(v.array(ProjectSchema)),
  postReposOwnerRepoProjects: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/projects',
      tags: ['repository'],
      summary: 'Create a project owned by a repository',
      successStatus: 201,
      successDescription: 'Project',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        card_type: v.optional(
          v.pipe(v.string(), v.description('Card type: "text_only" or "images_and_text"')),
        ),
        description: v.optional(v.string()),
        template_type: v.optional(
          v.pipe(
            v.string(),
            v.description('Template type: "none", "basic_kanban" or "bug_triage"'),
          ),
        ),
        title: v.string(),
      }),
    )
    .output(ProjectSchema),
  getReposOwnerRepoProjectsId: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/projects/{id}',
      tags: ['repository'],
      summary: 'Get a project',
      successDescription: 'Project',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ProjectSchema),
  deleteReposOwnerRepoProjectsId: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/projects/{id}',
      tags: ['repository'],
      summary: 'Delete a project',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  patchReposOwnerRepoProjectsId: oc
    .route({
      method: 'PATCH',
      path: '/repos/{owner}/{repo}/projects/{id}',
      tags: ['repository'],
      summary: 'Edit a project',
      successDescription: 'Project',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        card_type: v.optional(
          v.pipe(v.string(), v.description('Card type: "text_only" or "images_and_text"')),
        ),
        description: v.optional(v.string()),
        state: v.optional(StateTypeSchema),
        title: v.optional(v.string()),
      }),
    )
    .output(ProjectSchema),
  getReposOwnerRepoProjectsIdColumns: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/projects/{id}/columns',
      tags: ['repository'],
      summary: "List a project's columns",
      successDescription: 'ProjectColumnList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
    .output(v.array(ProjectColumnSchema)),
  postReposOwnerRepoProjectsIdColumns: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/projects/{id}/columns',
      tags: ['repository'],
      summary: 'Create a column in a project',
      successStatus: 201,
      successDescription: 'ProjectColumn',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        color: v.optional(
          v.pipe(v.string(), v.description('Column color in 6-digit hex format, e.g. #FF0000')),
        ),
        title: v.string(),
      }),
    )
    .output(ProjectColumnSchema),
  postReposOwnerRepoProjectsIdColumnsMove: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/projects/{id}/columns/move',
      tags: ['repository'],
      summary: "Reorder a project's columns",
      description:
        'Reorders every column of the project at once. The body lists all column IDs in their new order.',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_ids: v.pipe(
          v.array(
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
          v.description('Every column ID of the project, in the desired left-to-right order'),
        ),
      }),
    ),
  getReposOwnerRepoProjectsIdColumnsColumnId: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/projects/{id}/columns/{column_id}',
      tags: ['repository'],
      summary: 'Get a project column',
      successDescription: 'ProjectColumn',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ProjectColumnSchema),
  deleteReposOwnerRepoProjectsIdColumnsColumnId: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/projects/{id}/columns/{column_id}',
      tags: ['repository'],
      summary: 'Delete a project column',
      description:
        'The default column cannot be deleted while it is still the column new issues land in.',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  patchReposOwnerRepoProjectsIdColumnsColumnId: oc
    .route({
      method: 'PATCH',
      path: '/repos/{owner}/{repo}/projects/{id}/columns/{column_id}',
      tags: ['repository'],
      summary: 'Edit a project column',
      successDescription: 'ProjectColumn',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        color: v.optional(
          v.pipe(v.string(), v.description('Column color in 6-digit hex format, e.g. #FF0000')),
        ),
        sorting: v.optional(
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
            v.description('Position of the column within the project, between -128 and 127'),
          ),
        ),
        title: v.optional(v.string()),
      }),
    )
    .output(ProjectColumnSchema),
  postReposOwnerRepoProjectsIdColumnsColumnIdDefault: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/projects/{id}/columns/{column_id}/default',
      tags: ['repository'],
      summary: "Set a project's default column",
      description: 'The default column is where newly assigned issues land.',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getReposOwnerRepoProjectsIdColumnsColumnIdIssues: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/projects/{id}/columns/{column_id}/issues',
      tags: ['repository'],
      summary: 'List the issues in a project column',
      successDescription: 'IssueList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
    .output(v.array(IssueSchema)),
  postReposOwnerRepoProjectsIdColumnsColumnIdIssuesIssueId: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/projects/{id}/columns/{column_id}/issues/{issue_id}',
      tags: ['repository'],
      summary: 'Add an issue to a project column',
      description:
        'Assigns the issue to the project if it is not a member yet, then places it in the column.',
      successStatus: 201,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issue_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  deleteReposOwnerRepoProjectsIdColumnsColumnIdIssuesIssueId: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/projects/{id}/columns/{column_id}/issues/{issue_id}',
      tags: ['repository'],
      summary: 'Remove an issue from a project column',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issue_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postReposOwnerRepoProjectsIdIssuesIssueIdMove: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/projects/{id}/issues/{issue_id}/move',
      tags: ['repository'],
      summary: "Move an issue between a project's columns",
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issue_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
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
          v.description('Target column to move the issue into'),
        ),
        sorting: v.optional(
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
              'Position within the column, ascending. Omit to append. Negative values sort above\nthe rest, equal values are ordered newest first.',
            ),
          ),
        ),
      }),
    ),
  getReposOwnerRepoProjectsIdWorkflows: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/projects/{id}/workflows',
      tags: ['repository'],
      summary: "List a project's workflows",
      successDescription: 'ProjectWorkflowList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
    .output(v.array(ProjectWorkflowSchema)),
  postReposOwnerRepoProjectsIdWorkflows: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/projects/{id}/workflows',
      tags: ['repository'],
      summary: 'Create a project workflow',
      successStatus: 201,
      successDescription: 'ProjectWorkflow',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        actions: v.optional(ProjectWorkflowActionsSchema),
        enabled: v.optional(v.pipe(v.boolean(), v.description('defaults to true'))),
        event: v.string(),
        filters: v.optional(ProjectWorkflowFiltersSchema),
      }),
    )
    .output(ProjectWorkflowSchema),
  getReposOwnerRepoProjectsIdWorkflowsWorkflowId: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/projects/{id}/workflows/{workflow_id}',
      tags: ['repository'],
      summary: 'Get a project workflow',
      successDescription: 'ProjectWorkflow',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        workflow_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ProjectWorkflowSchema),
  deleteReposOwnerRepoProjectsIdWorkflowsWorkflowId: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/projects/{id}/workflows/{workflow_id}',
      tags: ['repository'],
      summary: 'Delete a project workflow',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        workflow_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  patchReposOwnerRepoProjectsIdWorkflowsWorkflowId: oc
    .route({
      method: 'PATCH',
      path: '/repos/{owner}/{repo}/projects/{id}/workflows/{workflow_id}',
      tags: ['repository'],
      summary: 'Edit a project workflow',
      successDescription: 'ProjectWorkflow',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        workflow_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        actions: v.optional(ProjectWorkflowActionsSchema),
        enabled: v.optional(v.boolean()),
        filters: v.optional(ProjectWorkflowFiltersSchema),
      }),
    )
    .output(ProjectWorkflowSchema),
  getReposOwnerRepoPulls: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/pulls',
      tags: ['repository'],
      summary: "List a repo's pull requests",
      successDescription: 'PullRequestList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        base_branch: v.optional(v.string()),
        state: v.optional(v.optional(v.picklist(['open', 'closed', 'all']), 'open')),
        sort: v.optional(
          v.picklist([
            'oldest',
            'recentupdate',
            'recentclose',
            'leastupdate',
            'mostcomment',
            'leastcomment',
            'priority',
          ]),
        ),
        milestone: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          ),
        ),
        poster: v.optional(v.string()),
        page: v.optional(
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
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
      }),
    )
    .output(v.array(PullRequestSchema)),
  postReposOwnerRepoPulls: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/pulls',
      tags: ['repository'],
      summary: 'Create a pull request',
      successStatus: 201,
      successDescription: 'PullRequest',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        allow_maintainer_edit: v.optional(
          v.pipe(v.boolean(), v.description('Whether maintainers can edit the pull request')),
        ),
        assignee: v.optional(v.pipe(v.string(), v.description('The primary assignee username'))),
        assignees: v.optional(
          v.pipe(v.array(v.string()), v.description('The list of assignee usernames')),
        ),
        base: v.optional(v.pipe(v.string(), v.description('The base branch for the pull request'))),
        body: v.optional(
          v.pipe(v.string(), v.description('The description body of the pull request')),
        ),
        due_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        head: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The head branch for the pull request, it could be a branch name on the base repository or\na form like `<username>:<branch>` which refers to the user's fork repository's branch.",
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.array(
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
            v.description('The list of label IDs to assign to the pull request'),
          ),
        ),
        milestone: v.optional(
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
            v.description('The milestone ID to assign to the pull request'),
          ),
        ),
        reviewers: v.optional(
          v.pipe(v.array(v.string()), v.description('The list of reviewer usernames')),
        ),
        team_reviewers: v.optional(
          v.pipe(v.array(v.string()), v.description('The list of team reviewer names')),
        ),
        title: v.optional(v.pipe(v.string(), v.description('The title of the pull request'))),
      }),
    )
    .output(PullRequestSchema),
  postReposOwnerRepoPullsCommentsIdResolve: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/pulls/comments/{id}/resolve',
      tags: ['repository'],
      summary: 'Resolve a pull request review comment',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postReposOwnerRepoPullsCommentsIdUnresolve: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/pulls/comments/{id}/unresolve',
      tags: ['repository'],
      summary: 'Unresolve a pull request review comment',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getReposOwnerRepoPullsPinned: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/pulls/pinned',
      tags: ['repository'],
      summary: "List a repo's pinned pull requests",
      successDescription: 'PullRequestList',
    })
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(v.array(PullRequestSchema)),
  getReposOwnerRepoPullsBaseHead: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/pulls/{base}/{head}',
      tags: ['repository'],
      summary: 'Get a pull request by base and head',
      successDescription: 'PullRequest',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), base: v.string(), head: v.string() }))
    .output(PullRequestSchema),
  getReposOwnerRepoPullsIndex: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/pulls/{index}',
      tags: ['repository'],
      summary: 'Get a pull request',
      successDescription: 'PullRequest',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(PullRequestSchema),
  patchReposOwnerRepoPullsIndex: oc
    .route({
      method: 'PATCH',
      path: '/repos/{owner}/{repo}/pulls/{index}',
      tags: ['repository'],
      summary:
        'Update a pull request. If using deadline only the date will be taken into account, and time of day ignored.',
      successStatus: 201,
      successDescription: 'PullRequest',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        allow_maintainer_edit: v.optional(
          v.pipe(v.boolean(), v.description('Whether to allow maintainer edits')),
        ),
        assignee: v.optional(
          v.pipe(v.string(), v.description('The new primary assignee username')),
        ),
        assignees: v.optional(
          v.pipe(v.array(v.string()), v.description('The new list of assignee usernames')),
        ),
        base: v.optional(
          v.pipe(v.string(), v.description('The new base branch for the pull request')),
        ),
        body: v.optional(
          v.pipe(v.string(), v.description('The new description body for the pull request')),
        ),
        content_version: v.optional(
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
              'The current version of the pull request content to detect conflicts during editing',
            ),
          ),
        ),
        due_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Deadline is the updated due date for the pull request, use null or empty string to remove the deadline',
            ),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.array(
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
            v.description('The new list of label IDs for the pull request'),
          ),
        ),
        milestone: v.optional(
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
            v.description('The new milestone ID for the pull request'),
          ),
        ),
        state: v.optional(v.pipe(v.string(), v.description('The new state for the pull request'))),
        title: v.optional(v.pipe(v.string(), v.description('The new title for the pull request'))),
        unset_due_date: v.optional(
          v.pipe(v.boolean(), v.description('Whether to remove the current deadline')),
        ),
      }),
    )
    .output(PullRequestSchema),
  getReposOwnerRepoPullsIndexDiffType: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/pulls/{index}.{diffType}',
      tags: ['repository'],
      summary: 'Get a pull request diff or patch',
      successDescription: 'APIString is a string response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        diffType: v.picklist(['diff', 'patch']),
        binary: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.string()),
  postReposOwnerRepoPullsIndexCommentsIdReplies: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/pulls/{index}/comments/{id}/replies',
      tags: ['repository'],
      summary: 'Reply to a pull request review comment',
      successStatus: 201,
      successDescription: 'PullComment',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        body: v.optional(v.string()),
      }),
    )
    .output(PullReviewCommentSchema),
  getReposOwnerRepoPullsIndexCommits: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/pulls/{index}/commits',
      tags: ['repository'],
      summary: 'Get commits for a pull request',
      successDescription: 'CommitList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
        verification: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        files: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(CommitSchema)),
  getReposOwnerRepoPullsIndexFiles: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/pulls/{index}/files',
      tags: ['repository'],
      summary: 'Get changed files for a pull request',
      successDescription: 'ChangedFileList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        'skip-to': v.optional(v.string()),
        whitespace: v.optional(
          v.picklist(['ignore-all', 'ignore-change', 'ignore-eol', 'show-all']),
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
    .output(v.array(ChangedFileSchema)),
  getReposOwnerRepoPullsIndexMerge: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/pulls/{index}/merge',
      tags: ['repository'],
      summary: 'Check if a pull request has been merged',
      successStatus: 204,
      successDescription: 'pull request has been merged',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postReposOwnerRepoPullsIndexMerge: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/pulls/{index}/merge',
      tags: ['repository'],
      summary: 'Merge a pull request',
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        delete_branch_after_merge: v.optional(v.boolean()),
        do: v.picklist([
          'merge',
          'rebase',
          'rebase-merge',
          'squash',
          'fast-forward-only',
          'manually-merged',
        ]),
        force_merge: v.optional(v.boolean()),
        head_commit_id: v.optional(v.string()),
        merge_commit_id: v.optional(v.string()),
        merge_message_field: v.optional(v.string()),
        merge_title_field: v.optional(v.string()),
        merge_when_checks_succeed: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Merge once branch protection requirements like required status checks and approvals are met. Other checks are not awaited.',
            ),
          ),
        ),
      }),
    ),
  deleteReposOwnerRepoPullsIndexMerge: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/pulls/{index}/merge',
      tags: ['repository'],
      summary: 'Cancel the scheduled auto merge for the given pull request',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getReposOwnerRepoPullsIndexMergeQueue: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/pulls/{index}/merge-queue',
      tags: ['repository'],
      summary: 'Get the merge queue entry of a pull request',
      successDescription: 'MergeQueueEntry',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(MergeQueueEntrySchema),
  postReposOwnerRepoPullsIndexMergeQueue: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/pulls/{index}/merge-queue',
      tags: ['repository'],
      summary: 'Add a pull request to the merge queue of its base branch',
      successDescription: 'MergeQueueEntry',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        head_commit_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Only add the pull request if its head is still this commit'),
          ),
        ),
        jump: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Put the pull request at the front of the queue, even if already queued, requires repository admin',
            ),
          ),
        ),
      }),
    )
    .output(MergeQueueEntrySchema),
  deleteReposOwnerRepoPullsIndexMergeQueue: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/pulls/{index}/merge-queue',
      tags: ['repository'],
      summary: 'Remove a pull request from the merge queue',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postReposOwnerRepoPullsIndexRequestedReviewers: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/pulls/{index}/requested_reviewers',
      tags: ['repository'],
      summary: 'create review requests for a pull request',
      successStatus: 201,
      successDescription: 'PullReviewList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        reviewers: v.optional(v.array(v.string())),
        team_reviewers: v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(PullReviewSchema)),
  deleteReposOwnerRepoPullsIndexRequestedReviewers: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/pulls/{index}/requested_reviewers',
      tags: ['repository'],
      summary: 'cancel review requests for a pull request',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        reviewers: v.optional(v.array(v.string())),
        team_reviewers: v.optional(v.array(v.string())),
      }),
    ),
  getReposOwnerRepoPullsIndexReviews: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/pulls/{index}/reviews',
      tags: ['repository'],
      summary: 'List all reviews for a pull request',
      successDescription: 'PullReviewList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
    .output(v.array(PullReviewSchema)),
  postReposOwnerRepoPullsIndexReviews: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/pulls/{index}/reviews',
      tags: ['repository'],
      summary: 'Create a review to a pull request',
      successDescription: 'PullReview',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        body: v.optional(v.string()),
        comments: v.optional(v.array(CreatePullReviewCommentSchema)),
        commit_id: v.optional(v.string()),
        event: v.optional(ReviewStateTypeSchema),
      }),
    )
    .output(PullReviewSchema),
  getReposOwnerRepoPullsIndexReviewsId: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/pulls/{index}/reviews/{id}',
      tags: ['repository'],
      summary: 'Get a specific review for a pull request',
      successDescription: 'PullReview',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(PullReviewSchema),
  postReposOwnerRepoPullsIndexReviewsId: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/pulls/{index}/reviews/{id}',
      tags: ['repository'],
      summary: 'Submit a pending review to a pull request',
      successDescription: 'PullReview',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        body: v.optional(v.string()),
        event: v.optional(ReviewStateTypeSchema),
      }),
    )
    .output(PullReviewSchema),
  putReposOwnerRepoPullsIndexReviewsId: oc
    .route({
      method: 'PUT',
      path: '/repos/{owner}/{repo}/pulls/{index}/reviews/{id}',
      tags: ['repository'],
      summary: 'Update the body of a submitted review',
      successDescription: 'PullReview',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        body: v.string(),
      }),
    )
    .output(PullReviewSchema),
  deleteReposOwnerRepoPullsIndexReviewsId: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/pulls/{index}/reviews/{id}',
      tags: ['repository'],
      summary: 'Delete a specific review from a pull request',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getReposOwnerRepoPullsIndexReviewsIdComments: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/pulls/{index}/reviews/{id}/comments',
      tags: ['repository'],
      summary: 'Get a specific review for a pull request',
      successDescription: 'PullCommentList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.array(PullReviewCommentSchema)),
  postReposOwnerRepoPullsIndexReviewsIdDismissals: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/pulls/{index}/reviews/{id}/dismissals',
      tags: ['repository'],
      summary: 'Dismiss a review for a pull request',
      successDescription: 'PullReview',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        message: v.optional(v.string()),
        priors: v.optional(v.boolean()),
      }),
    )
    .output(PullReviewSchema),
  postReposOwnerRepoPullsIndexReviewsIdUndismissals: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/pulls/{index}/reviews/{id}/undismissals',
      tags: ['repository'],
      summary: 'Cancel to dismiss a review for a pull request',
      successDescription: 'PullReview',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(PullReviewSchema),
  postReposOwnerRepoPullsIndexUpdate: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/pulls/{index}/update',
      tags: ['repository'],
      summary: "Merge PR's baseBranch into headBranch",
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        style: v.optional(v.picklist(['merge', 'rebase'])),
      }),
    ),
  getReposOwnerRepoPushMirrors: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/push_mirrors',
      tags: ['repository'],
      summary: 'Get all push mirrors of the repository',
      successDescription: 'PushMirrorList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
    .output(v.array(PushMirrorSchema)),
  postReposOwnerRepoPushMirrors: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/push_mirrors',
      tags: ['repository'],
      summary: 'add a push mirror to the repository',
      successDescription: 'PushMirror',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        interval: v.optional(
          v.pipe(v.string(), v.description('The sync interval for automatic updates')),
        ),
        remote_address: v.optional(
          v.pipe(v.string(), v.description('The remote repository URL to push to')),
        ),
        remote_password: v.optional(
          v.pipe(
            v.string(),
            v.description('The password for authentication with the remote repository'),
          ),
        ),
        remote_username: v.optional(
          v.pipe(
            v.string(),
            v.description('The username for authentication with the remote repository'),
          ),
        ),
        sync_on_commit: v.optional(
          v.pipe(v.boolean(), v.description('Whether to sync on every commit')),
        ),
      }),
    )
    .output(PushMirrorSchema),
  postReposOwnerRepoPushMirrorsSync: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/push_mirrors-sync',
      tags: ['repository'],
      summary: 'Sync all push mirrored repository',
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ owner: v.string(), repo: v.string() })),
  getReposOwnerRepoPushMirrorsName: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/push_mirrors/{name}',
      tags: ['repository'],
      summary: 'Get push mirror of the repository by remoteName',
      successDescription: 'PushMirror',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), name: v.string() }))
    .output(PushMirrorSchema),
  deleteReposOwnerRepoPushMirrorsName: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/push_mirrors/{name}',
      tags: ['repository'],
      summary: 'deletes a push mirror from a repository by remoteName',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), name: v.string() })),
  getReposOwnerRepoRawFilepath: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/raw/{filepath}',
      tags: ['repository'],
      summary: 'Get a file from a repository',
      successDescription: 'Returns raw file content.',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        filepath: v.string(),
        ref: v.optional(v.string()),
      }),
    ),
  getReposOwnerRepoReleases: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/releases',
      tags: ['repository'],
      summary: "List a repo's releases",
      successDescription: 'ReleaseList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        draft: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'pre-release': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        tag_filter: v.optional(v.string()),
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
    .output(v.array(ReleaseSchema)),
  postReposOwnerRepoReleases: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/releases',
      tags: ['repository'],
      summary: 'Create a release',
      successStatus: 201,
      successDescription: 'Release',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        body: v.optional(v.pipe(v.string(), v.description('The release notes or description'))),
        draft: v.optional(
          v.pipe(v.boolean(), v.description('Whether to create the release as a draft')),
        ),
        make_latest: v.optional(
          v.pipe(
            MakeLatestSchema,
            v.description(
              '"true" sets the release as the latest, "false" keeps the current latest, "legacy" returns to the newest stable release by date. If omitted, a newly published release becomes the latest only if it is the newest by date',
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The display title of the release'))),
        prerelease: v.optional(
          v.pipe(v.boolean(), v.description('Whether to mark the release as a prerelease')),
        ),
        tag_message: v.optional(v.pipe(v.string(), v.description('The message for the git tag'))),
        tag_name: v.string(),
        target_commitish: v.optional(
          v.pipe(v.string(), v.description('The target commitish for the release')),
        ),
      }),
    )
    .output(ReleaseSchema),
  getReposOwnerRepoReleasesLatest: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/releases/latest',
      tags: ['repository'],
      summary:
        'Gets the release set as latest, else the most recent non-prerelease, non-draft release of a repository by created_at',
      successDescription: 'Release',
    })
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(ReleaseSchema),
  getReposOwnerRepoReleasesTagsTag: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/releases/tags/{tag}',
      tags: ['repository'],
      summary: 'Get a release by tag name',
      successDescription: 'Release',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), tag: v.string() }))
    .output(ReleaseSchema),
  deleteReposOwnerRepoReleasesTagsTag: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/releases/tags/{tag}',
      tags: ['repository'],
      summary: 'Delete a release by tag name',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), tag: v.string() })),
  getReposOwnerRepoReleasesId: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/releases/{id}',
      tags: ['repository'],
      summary: 'Get a release',
      successDescription: 'Release',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ReleaseSchema),
  deleteReposOwnerRepoReleasesId: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/releases/{id}',
      tags: ['repository'],
      summary: 'Delete a release',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  patchReposOwnerRepoReleasesId: oc
    .route({
      method: 'PATCH',
      path: '/repos/{owner}/{repo}/releases/{id}',
      tags: ['repository'],
      summary: 'Update a release',
      successDescription: 'Release',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        body: v.optional(v.pipe(v.string(), v.description('The new release notes or description'))),
        draft: v.optional(v.pipe(v.boolean(), v.description('Whether to change the draft status'))),
        make_latest: v.optional(
          v.pipe(
            MakeLatestSchema,
            v.description(
              '"true" sets the release as the latest, "false" keeps the current latest, "legacy" returns to the newest stable release by date. If omitted, a newly published release becomes the latest only if it is the newest by date',
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The new display title of the release'))),
        prerelease: v.optional(
          v.pipe(v.boolean(), v.description('Whether to change the prerelease status')),
        ),
        tag_name: v.optional(v.pipe(v.string(), v.description('The new name of the git tag'))),
        target_commitish: v.optional(
          v.pipe(v.string(), v.description('The new target commitish for the release')),
        ),
      }),
    )
    .output(ReleaseSchema),
  getReposOwnerRepoReleasesIdAssets: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/releases/{id}/assets',
      tags: ['repository'],
      summary: "List release's attachments",
      successDescription: 'AttachmentList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(v.array(AttachmentSchema)),
  postReposOwnerRepoReleasesIdAssets: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/releases/{id}/assets',
      tags: ['repository'],
      summary: 'Create a release attachment',
      successStatus: 201,
      successDescription: 'Attachment',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        name: v.optional(v.string()),
      }),
    )
    .output(AttachmentSchema),
  getReposOwnerRepoReleasesIdAssetsAttachmentId: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/releases/{id}/assets/{attachment_id}',
      tags: ['repository'],
      summary: 'Get a release attachment',
      successDescription: 'Attachment',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        attachment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(AttachmentSchema),
  deleteReposOwnerRepoReleasesIdAssetsAttachmentId: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/releases/{id}/assets/{attachment_id}',
      tags: ['repository'],
      summary: 'Delete a release attachment',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        attachment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  patchReposOwnerRepoReleasesIdAssetsAttachmentId: oc
    .route({
      method: 'PATCH',
      path: '/repos/{owner}/{repo}/releases/{id}/assets/{attachment_id}',
      tags: ['repository'],
      summary: 'Edit a release attachment',
      successStatus: 201,
      successDescription: 'Attachment',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        attachment_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('Name is the new filename for the attachment')),
        ),
      }),
    )
    .output(AttachmentSchema),
  getReposOwnerRepoReviewers: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/reviewers',
      tags: ['repository'],
      summary: 'Return all users that can be requested to review in this repo',
      successDescription: 'UserList',
    })
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(v.array(UserSchema)),
  getReposOwnerRepoSigningKeyGpg: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/signing-key.gpg',
      tags: ['repository'],
      summary: 'Get signing-key.gpg for given repository',
      successDescription: 'GPG armored public key',
    })
    .input(v.object({ owner: v.string(), repo: v.string() })),
  getReposOwnerRepoSigningKeyPub: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/signing-key.pub',
      tags: ['repository'],
      summary: 'Get signing-key.pub for given repository',
      successDescription: 'ssh public key',
    })
    .input(v.object({ owner: v.string(), repo: v.string() })),
  getReposOwnerRepoStargazers: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/stargazers',
      tags: ['repository'],
      summary: "List a repo's stargazers",
      successDescription: 'UserList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
    .output(v.array(UserSchema)),
  getReposOwnerRepoStatusesSha: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/statuses/{sha}',
      tags: ['repository'],
      summary: "Get a commit's statuses",
      successDescription: 'CommitStatusList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        sha: v.string(),
        sort: v.optional(
          v.picklist(['oldest', 'recentupdate', 'leastupdate', 'leastindex', 'highestindex']),
        ),
        state: v.optional(v.picklist(['pending', 'success', 'error', 'failure', 'warning'])),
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
    .output(v.array(CommitStatusSchema)),
  postReposOwnerRepoStatusesSha: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/statuses/{sha}',
      tags: ['repository'],
      summary: 'Create a commit status',
      successStatus: 201,
      successDescription: 'CommitStatus',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        sha: v.string(),
        context: v.optional(
          v.pipe(
            v.string(),
            v.description('Context is the unique context identifier for the status'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Description provides a brief description of the status'),
          ),
        ),
        state: v.optional(
          v.pipe(
            CommitStatusStateSchema,
            v.description(
              'State represents the status state to set (pending, running, success, error, failure, warning, skipped)',
            ),
          ),
        ),
        target_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('TargetURL is the URL to link to for more details'),
          ),
        ),
      }),
    )
    .output(CommitStatusSchema),
  getReposOwnerRepoSubscribers: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/subscribers',
      tags: ['repository'],
      summary: "List a repo's watchers",
      successDescription: 'UserList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
    .output(v.array(UserSchema)),
  getReposOwnerRepoSubscription: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/subscription',
      tags: ['repository'],
      summary: 'Check if the current user is watching a repo',
      successDescription: 'WatchInfo',
    })
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(WatchInfoSchema),
  putReposOwnerRepoSubscription: oc
    .route({
      method: 'PUT',
      path: '/repos/{owner}/{repo}/subscription',
      tags: ['repository'],
      summary: 'Watch a repo',
      successDescription: 'WatchInfo',
    })
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(WatchInfoSchema),
  deleteReposOwnerRepoSubscription: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/subscription',
      tags: ['repository'],
      summary: 'Unwatch a repo',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ owner: v.string(), repo: v.string() })),
  getReposOwnerRepoTagProtections: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/tag_protections',
      tags: ['repository'],
      summary: 'List tag protections for a repository',
      successDescription: 'TagProtectionList',
    })
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(v.array(TagProtectionSchema)),
  postReposOwnerRepoTagProtections: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/tag_protections',
      tags: ['repository'],
      summary: 'Create a tag protections for a repository',
      successStatus: 201,
      successDescription: 'TagProtection',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        name_pattern: v.optional(
          v.pipe(v.string(), v.description('The pattern to match tag names for protection')),
        ),
        whitelist_teams: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('List of team names allowed to create/delete protected tags'),
          ),
        ),
        whitelist_usernames: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('List of usernames allowed to create/delete protected tags'),
          ),
        ),
      }),
    )
    .output(TagProtectionSchema),
  getReposOwnerRepoTagProtectionsId: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/tag_protections/{id}',
      tags: ['repository'],
      summary: 'Get a specific tag protection for the repository',
      successDescription: 'TagProtection',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
    .output(TagProtectionSchema),
  deleteReposOwnerRepoTagProtectionsId: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/tag_protections/{id}',
      tags: ['repository'],
      summary: 'Delete a specific tag protection for the repository',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
  patchReposOwnerRepoTagProtectionsId: oc
    .route({
      method: 'PATCH',
      path: '/repos/{owner}/{repo}/tag_protections/{id}',
      tags: ['repository'],
      summary: 'Edit a tag protections for a repository. Only fields that are set will be changed',
      successDescription: 'TagProtection',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        name_pattern: v.optional(
          v.pipe(v.string(), v.description('The pattern to match tag names for protection')),
        ),
        whitelist_teams: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('List of team names allowed to create/delete protected tags'),
          ),
        ),
        whitelist_usernames: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('List of usernames allowed to create/delete protected tags'),
          ),
        ),
      }),
    )
    .output(TagProtectionSchema),
  getReposOwnerRepoTags: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/tags',
      tags: ['repository'],
      summary: "List a repository's tags",
      successDescription: 'TagList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
    .output(v.array(TagSchema)),
  postReposOwnerRepoTags: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/tags',
      tags: ['repository'],
      summary: 'Create a new git tag in a repository',
      successDescription: 'Tag',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        message: v.optional(
          v.pipe(v.string(), v.description('The message to associate with the tag')),
        ),
        tag_name: v.pipe(v.string(), v.description('The name of the tag to create')),
        target: v.optional(
          v.pipe(v.string(), v.description('The target commit SHA or branch name for the tag')),
        ),
      }),
    )
    .output(TagSchema),
  getReposOwnerRepoTagsTag: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/tags/{tag}',
      tags: ['repository'],
      summary: 'Get the tag of a repository by tag name',
      successDescription: 'Tag',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), tag: v.string() }))
    .output(TagSchema),
  deleteReposOwnerRepoTagsTag: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/tags/{tag}',
      tags: ['repository'],
      summary: "Delete a repository's tag by name",
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), tag: v.string() })),
  getReposOwnerRepoTeams: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/teams',
      tags: ['repository'],
      summary: "List a repository's teams",
      successDescription: 'TeamList',
    })
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(v.array(TeamSchema)),
  getReposOwnerRepoTeamsTeam: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/teams/{team}',
      tags: ['repository'],
      summary: 'Check if a team is assigned to a repository',
      successDescription: 'Team',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), team: v.string() }))
    .output(TeamSchema),
  putReposOwnerRepoTeamsTeam: oc
    .route({
      method: 'PUT',
      path: '/repos/{owner}/{repo}/teams/{team}',
      tags: ['repository'],
      summary: 'Add a team to a repository',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), team: v.string() })),
  deleteReposOwnerRepoTeamsTeam: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/teams/{team}',
      tags: ['repository'],
      summary: 'Delete a team from a repository',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), team: v.string() })),
  getReposOwnerRepoTimes: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/times',
      tags: ['repository'],
      summary: "List a repo's tracked times",
      successDescription: 'TrackedTimeList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        user: v.optional(v.string()),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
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
    .output(v.array(TrackedTimeSchema)),
  getReposOwnerRepoTimesUser: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/times/{user}',
      tags: ['repository'],
      summary: "List a user's tracked times in a repo",
      deprecated: true,
      successDescription: 'TrackedTimeList',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), user: v.string() }))
    .output(v.array(TrackedTimeSchema)),
  getReposOwnerRepoTopics: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/topics',
      tags: ['repository'],
      summary: 'Get list of topics that a repository has',
      successDescription: 'TopicNames',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
    .output(TopicNameSchema),
  putReposOwnerRepoTopics: oc
    .route({
      method: 'PUT',
      path: '/repos/{owner}/{repo}/topics',
      tags: ['repository'],
      summary: 'Replace list of topics for a repository',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        topics: v.optional(v.pipe(v.array(v.string()), v.description('list of topic names'))),
      }),
    ),
  putReposOwnerRepoTopicsTopic: oc
    .route({
      method: 'PUT',
      path: '/repos/{owner}/{repo}/topics/{topic}',
      tags: ['repository'],
      summary: 'Add a topic to a repository',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), topic: v.string() })),
  deleteReposOwnerRepoTopicsTopic: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/topics/{topic}',
      tags: ['repository'],
      summary: 'Delete a topic from a repository',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), topic: v.string() })),
  postReposOwnerRepoTransfer: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/transfer',
      tags: ['repository'],
      summary: 'Transfer a repo ownership',
      successStatus: 202,
      successDescription: 'Repository',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        new_owner: v.string(),
        team_ids: v.optional(
          v.pipe(
            v.array(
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
            v.description(
              'ID of the team or teams to add to the repository. Teams can only be added to organization-owned repositories.',
            ),
          ),
        ),
      }),
    )
    .output(RepositorySchema),
  postReposOwnerRepoTransferAccept: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/transfer/accept',
      tags: ['repository'],
      summary: 'Accept a repo transfer',
      successStatus: 202,
      successDescription: 'Repository',
    })
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(RepositorySchema),
  postReposOwnerRepoTransferReject: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/transfer/reject',
      tags: ['repository'],
      summary: 'Reject a repo transfer',
      successDescription: 'Repository',
    })
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(RepositorySchema),
  postReposOwnerRepoWikiNew: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/wiki/new',
      tags: ['repository'],
      summary: 'Create a wiki page',
      successStatus: 201,
      successDescription: 'WikiPage',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        content_base64: v.optional(
          v.pipe(v.string(), v.description('content must be base64 encoded')),
        ),
        message: v.optional(
          v.pipe(v.string(), v.description('optional commit message summarizing the change')),
        ),
        title: v.optional(
          v.pipe(v.string(), v.description('page title. leave empty to keep unchanged')),
        ),
      }),
    )
    .output(WikiPageSchema),
  getReposOwnerRepoWikiPagePageName: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/wiki/page/{pageName}',
      tags: ['repository'],
      summary: 'Get a wiki page',
      successDescription: 'WikiPage',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), pageName: v.string() }))
    .output(WikiPageSchema),
  deleteReposOwnerRepoWikiPagePageName: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/wiki/page/{pageName}',
      tags: ['repository'],
      summary: 'Delete a wiki page',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ owner: v.string(), repo: v.string(), pageName: v.string() })),
  patchReposOwnerRepoWikiPagePageName: oc
    .route({
      method: 'PATCH',
      path: '/repos/{owner}/{repo}/wiki/page/{pageName}',
      tags: ['repository'],
      summary: 'Edit a wiki page',
      successDescription: 'WikiPage',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        pageName: v.string(),
        content_base64: v.optional(
          v.pipe(v.string(), v.description('content must be base64 encoded')),
        ),
        message: v.optional(
          v.pipe(v.string(), v.description('optional commit message summarizing the change')),
        ),
        title: v.optional(
          v.pipe(v.string(), v.description('page title. leave empty to keep unchanged')),
        ),
      }),
    )
    .output(WikiPageSchema),
  getReposOwnerRepoWikiPages: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/wiki/pages',
      tags: ['repository'],
      summary: 'Get all wiki pages',
      successDescription: 'WikiPageList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
    .output(v.array(WikiPageMetaDataSchema)),
  getReposOwnerRepoWikiRevisionsPageName: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/wiki/revisions/{pageName}',
      tags: ['repository'],
      summary: 'Get revisions of a wiki page',
      successDescription: 'WikiCommitList',
    })
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        pageName: v.string(),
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
      }),
    )
    .output(WikiCommitListSchema),
  postReposTemplateOwnerTemplateRepoGenerate: oc
    .route({
      method: 'POST',
      path: '/repos/{template_owner}/{template_repo}/generate',
      tags: ['repository'],
      summary: 'Create a repository using a template',
      successStatus: 201,
      successDescription: 'Repository',
    })
    .input(
      v.object({
        template_owner: v.string(),
        template_repo: v.string(),
        avatar: v.optional(
          v.pipe(v.boolean(), v.description('include avatar of the template repo')),
        ),
        default_branch: v.optional(
          v.pipe(v.string(), v.description('Default branch of the new repository')),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of the repository to create')),
        ),
        git_content: v.optional(
          v.pipe(
            v.boolean(),
            v.description('include git content of default branch in template repo'),
          ),
        ),
        git_hooks: v.optional(
          v.pipe(v.boolean(), v.description('include git hooks in template repo')),
        ),
        labels: v.optional(v.pipe(v.boolean(), v.description('include labels in template repo'))),
        name: v.string(),
        owner: v.pipe(
          v.string(),
          v.description(
            "the organization's name or individual user's name who will own the new repository",
          ),
        ),
        private: v.optional(
          v.pipe(v.boolean(), v.description('Whether the repository is private')),
        ),
        protected_branch: v.optional(
          v.pipe(v.boolean(), v.description('include protected branches in template repo')),
        ),
        topics: v.optional(v.pipe(v.boolean(), v.description('include topics in template repo'))),
        webhooks: v.optional(
          v.pipe(v.boolean(), v.description('include webhooks in template repo')),
        ),
      }),
    )
    .output(RepositorySchema),
  getRepositoriesId: oc
    .route({
      method: 'GET',
      path: '/repositories/{id}',
      tags: ['repository'],
      summary: 'Get a repository by id',
      successDescription: 'Repository',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(RepositorySchema),
  getSearchCode: oc
    .route({
      method: 'GET',
      path: '/search/code',
      tags: ['repository'],
      summary: 'Search the code of all repositories',
      description:
        'Authentication is required. The default branches are searched with the code indexer. Regular expressions are not supported. The result window is limited to 1000 files (page * limit).',
      successDescription: 'CodeSearchResults',
    })
    .input(
      v.object({
        q: v.string(),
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
    .output(CodeSearchResultsSchema),
  getSettingsApi: oc
    .route({
      method: 'GET',
      path: '/settings/api',
      tags: ['settings'],
      summary: "Get instance's global settings for api",
      successDescription: 'GeneralAPISettings',
    })
    .output(GeneralAPISettingsSchema),
  getSettingsAttachment: oc
    .route({
      method: 'GET',
      path: '/settings/attachment',
      tags: ['settings'],
      summary: "Get instance's global settings for Attachment",
      successDescription: 'GeneralAttachmentSettings',
    })
    .output(GeneralAttachmentSettingsSchema),
  getSettingsRepository: oc
    .route({
      method: 'GET',
      path: '/settings/repository',
      tags: ['settings'],
      summary: "Get instance's global settings for repositories",
      successDescription: 'GeneralRepoSettings',
    })
    .output(GeneralRepoSettingsSchema),
  getSettingsUi: oc
    .route({
      method: 'GET',
      path: '/settings/ui',
      tags: ['settings'],
      summary: "Get instance's global settings for ui",
      successDescription: 'GeneralUISettings',
    })
    .output(GeneralUISettingsSchema),
  getSigningKeyGpg: oc.route({
    method: 'GET',
    path: '/signing-key.gpg',
    tags: ['miscellaneous'],
    summary: 'Get default signing-key.gpg',
    successDescription: 'GPG armored public key',
  }),
  getSigningKeyPub: oc.route({
    method: 'GET',
    path: '/signing-key.pub',
    tags: ['miscellaneous'],
    summary: 'Get default signing-key.pub',
    successDescription: 'ssh public key',
  }),
  getTeamsId: oc
    .route({
      method: 'GET',
      path: '/teams/{id}',
      tags: ['organization'],
      summary: 'Get a team',
      successDescription: 'Team',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(TeamSchema),
  deleteTeamsId: oc
    .route({
      method: 'DELETE',
      path: '/teams/{id}',
      tags: ['organization'],
      summary: 'Delete a team',
      successStatus: 204,
      successDescription: 'team deleted',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  patchTeamsId: oc
    .route({
      method: 'PATCH',
      path: '/teams/{id}',
      tags: ['organization'],
      summary: 'Edit a team',
      successDescription: 'Team',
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
        can_create_org_repo: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the team can create repositories in the organization'),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('The description of the team'))),
        includes_all_repositories: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the team has access to all repositories in the organization'),
          ),
        ),
        name: v.string(),
        permission: v.optional(
          v.pipe(
            RepoWritePermissionSchema,
            v.description('All units have this permission (read/write/admin)'),
          ),
        ),
        units: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Deprecated: This variable should be replaced by UnitsMap and will be dropped in later versions.',
            ),
            v.metadata({
              examples: [
                [
                  'repo.code',
                  'repo.issues',
                  'repo.ext_issues',
                  'repo.wiki',
                  'repo.pulls',
                  'repo.releases',
                  'repo.projects',
                  'repo.ext_wiki',
                ],
              ],
              deprecated: true,
            }),
          ),
        ),
        units_map: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.metadata({
              examples: [
                {
                  'repo.code': 'read',
                  'repo.ext_issues': 'none',
                  'repo.ext_wiki': 'none',
                  'repo.issues': 'write',
                  'repo.projects': 'none',
                  'repo.pulls': 'owner',
                  'repo.releases': 'none',
                  'repo.wiki': 'admin',
                },
              ],
            }),
          ),
        ),
        visibility: v.optional(
          v.pipe(
            TeamVisibilitySchema,
            v.description(
              'Team visibility within the organization. When omitted, visibility is\nleft unchanged.',
            ),
          ),
        ),
      }),
    )
    .output(TeamSchema),
  getTeamsIdActivitiesFeeds: oc
    .route({
      method: 'GET',
      path: '/teams/{id}/activities/feeds',
      tags: ['organization'],
      summary: "List a team's activity feeds",
      successDescription: 'ActivityFeedsList',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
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
    .output(v.array(ActivitySchema)),
  getTeamsIdMembers: oc
    .route({
      method: 'GET',
      path: '/teams/{id}/members',
      tags: ['organization'],
      summary: "List a team's members",
      successDescription: 'UserList',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
    .output(v.array(UserSchema)),
  getTeamsIdMembersUsername: oc
    .route({
      method: 'GET',
      path: '/teams/{id}/members/{username}',
      tags: ['organization'],
      summary: 'List a particular member of team',
      successDescription: 'User',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        username: v.string(),
      }),
    )
    .output(UserSchema),
  putTeamsIdMembersUsername: oc
    .route({
      method: 'PUT',
      path: '/teams/{id}/members/{username}',
      tags: ['organization'],
      summary: 'Add a team member',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        username: v.string(),
      }),
    ),
  deleteTeamsIdMembersUsername: oc
    .route({
      method: 'DELETE',
      path: '/teams/{id}/members/{username}',
      tags: ['organization'],
      summary: 'Remove a team member',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        username: v.string(),
      }),
    ),
  getTeamsIdRepos: oc
    .route({
      method: 'GET',
      path: '/teams/{id}/repos',
      tags: ['organization'],
      summary: "List a team's repos",
      successDescription: 'RepositoryList',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
    .output(v.array(RepositorySchema)),
  getTeamsIdReposOrgRepo: oc
    .route({
      method: 'GET',
      path: '/teams/{id}/repos/{org}/{repo}',
      tags: ['organization'],
      summary: 'List a particular repo of team',
      successDescription: 'Repository',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        org: v.string(),
        repo: v.string(),
      }),
    )
    .output(RepositorySchema),
  putTeamsIdReposOrgRepo: oc
    .route({
      method: 'PUT',
      path: '/teams/{id}/repos/{org}/{repo}',
      tags: ['organization'],
      summary: 'Add a repository to a team',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        org: v.string(),
        repo: v.string(),
      }),
    ),
  deleteTeamsIdReposOrgRepo: oc
    .route({
      method: 'DELETE',
      path: '/teams/{id}/repos/{org}/{repo}',
      tags: ['organization'],
      summary: 'Remove a repository from a team',
      description:
        'This does not delete the repository, it only removes the repository from the team.',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        org: v.string(),
        repo: v.string(),
      }),
    ),
  getToken: oc
    .route({
      method: 'GET',
      path: '/token',
      tags: ['miscellaneous'],
      summary: 'Get the currently authenticated token',
      successDescription: 'CurrentAccessToken represents the currently authenticated access token.',
    })
    .output(CurrentAccessTokenSchema),
  deleteToken: oc.route({
    method: 'DELETE',
    path: '/token',
    tags: ['miscellaneous'],
    summary: 'Delete the currently authenticated token',
    successStatus: 204,
    successDescription: 'token deleted',
  }),
  getTopicsSearch: oc
    .route({
      method: 'GET',
      path: '/topics/search',
      tags: ['repository'],
      summary: 'search topics via keyword',
      successDescription: 'TopicListResponse',
    })
    .input(
      v.object({
        q: v.string(),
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
    .output(TopicListResponseSchema),
  getUser: oc
    .route({
      method: 'GET',
      path: '/user',
      tags: ['user'],
      summary: 'Get the authenticated user',
      successDescription: 'User',
    })
    .output(UserSchema),
  getUserActionsJobs: oc
    .route({
      method: 'GET',
      path: '/user/actions/jobs',
      tags: ['user'],
      summary: 'Get workflow jobs',
      successDescription: 'WorkflowJobsList',
    })
    .input(
      v.object({
        status: v.optional(v.string()),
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
        sort: v.optional(v.string()),
        order: v.optional(v.string()),
      }),
    )
    .output(ActionWorkflowJobsResponseSchema),
  getUserActionsRunners: oc
    .route({
      method: 'GET',
      path: '/user/actions/runners',
      tags: ['user'],
      summary: 'Get user-level runners',
      successDescription: 'RunnerList',
    })
    .input(
      v.object({
        disabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ActionRunnersResponseSchema),
  postUserActionsRunnersRegistrationToken: oc.route({
    method: 'POST',
    path: '/user/actions/runners/registration-token',
    tags: ['user'],
    summary: "Get a user's actions runner registration token",
    successDescription: 'RegistrationToken is response related to registration token',
  }),
  getUserActionsRunnersRunnerId: oc
    .route({
      method: 'GET',
      path: '/user/actions/runners/{runner_id}',
      tags: ['user'],
      summary: 'Get a user-level runner',
      successDescription: 'Runner',
    })
    .input(v.object({ runner_id: v.string() }))
    .output(ActionRunnerSchema),
  deleteUserActionsRunnersRunnerId: oc
    .route({
      method: 'DELETE',
      path: '/user/actions/runners/{runner_id}',
      tags: ['user'],
      summary: 'Delete a user-level runner',
      successStatus: 204,
      successDescription: 'runner has been deleted',
    })
    .input(v.object({ runner_id: v.string() })),
  patchUserActionsRunnersRunnerId: oc
    .route({
      method: 'PATCH',
      path: '/user/actions/runners/{runner_id}',
      tags: ['user'],
      summary: 'Update a user-level runner',
      successDescription: 'Runner',
    })
    .input(v.object({ runner_id: v.string(), disabled: v.boolean() }))
    .output(ActionRunnerSchema),
  getUserActionsRuns: oc
    .route({
      method: 'GET',
      path: '/user/actions/runs',
      tags: ['user'],
      summary: 'Get workflow runs',
      successDescription: 'WorkflowRunsList',
    })
    .input(
      v.object({
        event: v.optional(v.string()),
        branch: v.optional(v.string()),
        status: v.optional(v.string()),
        actor: v.optional(v.string()),
        head_sha: v.optional(v.string()),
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
    .output(ActionWorkflowRunsResponseSchema),
  putUserActionsSecretsSecretname: oc
    .route({
      method: 'PUT',
      path: '/user/actions/secrets/{secretname}',
      tags: ['user'],
      summary: 'Create or Update a secret value in a user scope',
      successStatus: 201,
      successDescription: 'response when creating a secret',
    })
    .input(
      v.object({
        secretname: v.string(),
        data: v.pipe(v.string(), v.description('Data of the secret to update')),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of the secret to update')),
        ),
      }),
    ),
  deleteUserActionsSecretsSecretname: oc
    .route({
      method: 'DELETE',
      path: '/user/actions/secrets/{secretname}',
      tags: ['user'],
      summary: 'Delete a secret in a user scope',
      successStatus: 204,
      successDescription: 'delete one secret of the user',
    })
    .input(v.object({ secretname: v.string() })),
  getUserActionsVariables: oc
    .route({
      method: 'GET',
      path: '/user/actions/variables',
      tags: ['user'],
      summary: 'Get the user-level list of variables which is created by current doer',
      successDescription: 'VariableList',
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
    .output(v.array(ActionVariableSchema)),
  getUserActionsVariablesVariablename: oc
    .route({
      method: 'GET',
      path: '/user/actions/variables/{variablename}',
      tags: ['user'],
      summary: 'Get a user-level variable which is created by current doer',
      successDescription: 'ActionVariable',
    })
    .input(v.object({ variablename: v.string() }))
    .output(ActionVariableSchema),
  postUserActionsVariablesVariablename: oc
    .route({
      method: 'POST',
      path: '/user/actions/variables/{variablename}',
      tags: ['user'],
      summary: 'Create a user-level variable',
      successStatus: 201,
      successDescription: 'successfully created the user-level variable',
    })
    .input(
      v.object({
        variablename: v.string(),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of the variable to create')),
        ),
        value: v.pipe(v.string(), v.description('Value of the variable to create')),
      }),
    ),
  putUserActionsVariablesVariablename: oc
    .route({
      method: 'PUT',
      path: '/user/actions/variables/{variablename}',
      tags: ['user'],
      summary: 'Update a user-level variable which is created by current doer',
      successStatus: 201,
      successDescription: 'response when updating a variable',
    })
    .input(
      v.object({
        variablename: v.string(),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of the variable to update')),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "New name for the variable. If the field is empty, the variable name won't be updated.",
            ),
          ),
        ),
        value: v.pipe(v.string(), v.description('Value of the variable to update')),
      }),
    ),
  deleteUserActionsVariablesVariablename: oc
    .route({
      method: 'DELETE',
      path: '/user/actions/variables/{variablename}',
      tags: ['user'],
      summary: 'Delete a user-level variable which is created by current doer',
      successStatus: 201,
      successDescription: 'response when deleting a variable',
    })
    .input(v.object({ variablename: v.string() })),
  getUserApplicationsOauth2: oc
    .route({
      method: 'GET',
      path: '/user/applications/oauth2',
      tags: ['user'],
      summary: "List the authenticated user's oauth2 applications",
      successDescription: 'OAuth2ApplicationList represents a list of OAuth2 applications.',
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
    .output(v.array(OAuth2ApplicationSchema)),
  postUserApplicationsOauth2: oc
    .route({
      method: 'POST',
      path: '/user/applications/oauth2',
      tags: ['user'],
      summary: 'creates a new OAuth2 application',
      successStatus: 201,
      successDescription: 'OAuth2Application',
    })
    .input(CreateOAuth2ApplicationOptionsSchema)
    .output(OAuth2ApplicationSchema),
  getUserApplicationsOauth2Id: oc
    .route({
      method: 'GET',
      path: '/user/applications/oauth2/{id}',
      tags: ['user'],
      summary: 'get an OAuth2 Application',
      successDescription: 'OAuth2Application',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(OAuth2ApplicationSchema),
  deleteUserApplicationsOauth2Id: oc
    .route({
      method: 'DELETE',
      path: '/user/applications/oauth2/{id}',
      tags: ['user'],
      summary: 'delete an OAuth2 Application',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  patchUserApplicationsOauth2Id: oc
    .route({
      method: 'PATCH',
      path: '/user/applications/oauth2/{id}',
      tags: ['user'],
      summary: 'update an OAuth2 Application, this includes regenerating the client secret',
      successDescription: 'OAuth2Application',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        confidential_client: v.optional(
          v.pipe(v.boolean(), v.description('Whether the client is confidential')),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of the OAuth2 application'))),
        redirect_uris: v.optional(
          v.pipe(v.array(v.string()), v.description('The list of allowed redirect URIs')),
        ),
        skip_secondary_authorization: v.optional(
          v.pipe(v.boolean(), v.description('Whether to skip secondary authorization')),
        ),
      }),
    )
    .output(OAuth2ApplicationSchema),
  postUserAvatar: oc
    .route({
      method: 'POST',
      path: '/user/avatar',
      tags: ['user'],
      summary: 'Update Avatar',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(UpdateUserAvatarOptionSchema),
  deleteUserAvatar: oc.route({
    method: 'DELETE',
    path: '/user/avatar',
    tags: ['user'],
    summary: 'Delete Avatar',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  }),
  getUserBlocks: oc
    .route({
      method: 'GET',
      path: '/user/blocks',
      tags: ['user'],
      summary: 'List users blocked by the authenticated user',
      successDescription: 'UserList',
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
    .output(v.array(UserSchema)),
  getUserBlocksUsername: oc
    .route({
      method: 'GET',
      path: '/user/blocks/{username}',
      tags: ['user'],
      summary: 'Check if a user is blocked by the authenticated user',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ username: v.string() })),
  putUserBlocksUsername: oc
    .route({
      method: 'PUT',
      path: '/user/blocks/{username}',
      tags: ['user'],
      summary: 'Block a user',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ username: v.string(), note: v.optional(v.string()) })),
  deleteUserBlocksUsername: oc
    .route({
      method: 'DELETE',
      path: '/user/blocks/{username}',
      tags: ['user'],
      summary: 'Unblock a user',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ username: v.string() })),
  getUserEmails: oc
    .route({
      method: 'GET',
      path: '/user/emails',
      tags: ['user'],
      summary: "List the authenticated user's email addresses",
      successDescription: 'EmailList',
    })
    .output(v.array(EmailSchema)),
  postUserEmails: oc
    .route({
      method: 'POST',
      path: '/user/emails',
      tags: ['user'],
      summary: 'Add email addresses',
      successStatus: 201,
      successDescription: 'EmailList',
    })
    .input(CreateEmailOptionSchema)
    .output(v.array(EmailSchema)),
  deleteUserEmails: oc
    .route({
      method: 'DELETE',
      path: '/user/emails',
      tags: ['user'],
      summary: 'Delete email addresses',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(DeleteEmailOptionSchema),
  getUserFollowers: oc
    .route({
      method: 'GET',
      path: '/user/followers',
      tags: ['user'],
      summary: "List the authenticated user's followers",
      successDescription: 'UserList',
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
    .output(v.array(UserSchema)),
  getUserFollowing: oc
    .route({
      method: 'GET',
      path: '/user/following',
      tags: ['user'],
      summary: 'List the users that the authenticated user is following',
      successDescription: 'UserList',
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
    .output(v.array(UserSchema)),
  getUserFollowingUsername: oc
    .route({
      method: 'GET',
      path: '/user/following/{username}',
      tags: ['user'],
      summary: 'Check whether a user is followed by the authenticated user',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ username: v.string() })),
  putUserFollowingUsername: oc
    .route({
      method: 'PUT',
      path: '/user/following/{username}',
      tags: ['user'],
      summary: 'Follow a user',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ username: v.string() })),
  deleteUserFollowingUsername: oc
    .route({
      method: 'DELETE',
      path: '/user/following/{username}',
      tags: ['user'],
      summary: 'Unfollow a user',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ username: v.string() })),
  getUserGpgKeyToken: oc
    .route({
      method: 'GET',
      path: '/user/gpg_key_token',
      tags: ['user'],
      summary: 'Get a Token to verify',
      successDescription: 'APIString is a string response',
    })
    .output(v.string()),
  postUserGpgKeyVerify: oc
    .route({
      method: 'POST',
      path: '/user/gpg_key_verify',
      tags: ['user'],
      summary: 'Verify a GPG key',
      successStatus: 201,
      successDescription: 'GPGKey',
    })
    .output(GPGKeySchema),
  getUserGpgKeys: oc
    .route({
      method: 'GET',
      path: '/user/gpg_keys',
      tags: ['user'],
      summary: "List the authenticated user's GPG keys",
      successDescription: 'GPGKeyList',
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
    .output(v.array(GPGKeySchema)),
  postUserGpgKeys: oc
    .route({
      method: 'POST',
      path: '/user/gpg_keys',
      tags: ['user'],
      summary: 'Create a GPG key',
      successStatus: 201,
      successDescription: 'GPGKey',
    })
    .input(CreateGPGKeyOptionSchema)
    .output(GPGKeySchema),
  getUserGpgKeysId: oc
    .route({
      method: 'GET',
      path: '/user/gpg_keys/{id}',
      tags: ['user'],
      summary: 'Get a GPG key',
      successDescription: 'GPGKey',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(GPGKeySchema),
  deleteUserGpgKeysId: oc
    .route({
      method: 'DELETE',
      path: '/user/gpg_keys/{id}',
      tags: ['user'],
      summary: 'Remove a GPG key',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getUserHooks: oc
    .route({
      method: 'GET',
      path: '/user/hooks',
      tags: ['user'],
      summary: "List the authenticated user's webhooks",
      successDescription: 'HookList',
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
    .output(v.array(HookSchema)),
  postUserHooks: oc
    .route({
      method: 'POST',
      path: '/user/hooks',
      tags: ['user'],
      summary: 'Create a hook',
      successStatus: 201,
      successDescription: 'Hook',
    })
    .input(CreateHookOptionSchema)
    .output(HookSchema),
  getUserHooksId: oc
    .route({
      method: 'GET',
      path: '/user/hooks/{id}',
      tags: ['user'],
      summary: 'Get a hook',
      successDescription: 'Hook',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(HookSchema),
  deleteUserHooksId: oc
    .route({
      method: 'DELETE',
      path: '/user/hooks/{id}',
      tags: ['user'],
      summary: 'Delete a hook',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  patchUserHooksId: oc
    .route({
      method: 'PATCH',
      path: '/user/hooks/{id}',
      tags: ['user'],
      summary: 'Update a hook',
      successDescription: 'Hook',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        active: v.optional(
          v.pipe(v.boolean(), v.description('Whether the webhook is active and will be triggered')),
        ),
        authorization_header: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Authorization header to include in webhook requests, omitted keeps the current value unless the url changes',
            ),
          ),
        ),
        branch_filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Branch filter pattern to determine which branches trigger the webhook, omitted keeps the current value',
            ),
          ),
        ),
        config: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Configuration settings for the webhook'),
          ),
        ),
        events: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of events that trigger this webhook, omitted or empty keeps the current events',
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Optional human-readable name'))),
      }),
    )
    .output(HookSchema),
  getUserKeys: oc
    .route({
      method: 'GET',
      path: '/user/keys',
      tags: ['user'],
      summary: "List the authenticated user's public keys",
      successDescription: 'PublicKeyList',
    })
    .input(
      v.object({
        fingerprint: v.optional(v.string()),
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
    .output(v.array(PublicKeySchema)),
  postUserKeys: oc
    .route({
      method: 'POST',
      path: '/user/keys',
      tags: ['user'],
      summary: 'Create a public key',
      successStatus: 201,
      successDescription: 'PublicKey',
    })
    .input(CreateKeyOptionSchema)
    .output(PublicKeySchema),
  getUserKeysId: oc
    .route({
      method: 'GET',
      path: '/user/keys/{id}',
      tags: ['user'],
      summary: 'Get a public key',
      successDescription: 'PublicKey',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(PublicKeySchema),
  deleteUserKeysId: oc
    .route({
      method: 'DELETE',
      path: '/user/keys/{id}',
      tags: ['user'],
      summary: 'Delete a public key',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getUserOrgs: oc
    .route({
      method: 'GET',
      path: '/user/orgs',
      tags: ['organization'],
      summary: "List the current user's organizations",
      successDescription: 'OrganizationList',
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
    .output(v.array(OrganizationSchema)),
  getUserProjects: oc
    .route({
      method: 'GET',
      path: '/user/projects',
      tags: ['user'],
      summary: 'List your projects',
      successDescription: 'ProjectList',
    })
    .input(
      v.object({
        state: v.optional(v.optional(v.picklist(['open', 'closed', 'all']), 'open')),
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
    .output(v.array(ProjectSchema)),
  postUserProjects: oc
    .route({
      method: 'POST',
      path: '/user/projects',
      tags: ['user'],
      summary: 'Create a project owned by the authenticated user',
      successStatus: 201,
      successDescription: 'Project',
    })
    .input(CreateProjectOptionSchema)
    .output(ProjectSchema),
  getUserProjectsId: oc
    .route({
      method: 'GET',
      path: '/user/projects/{id}',
      tags: ['user'],
      summary: 'Get a project',
      successDescription: 'Project',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ProjectSchema),
  deleteUserProjectsId: oc
    .route({
      method: 'DELETE',
      path: '/user/projects/{id}',
      tags: ['user'],
      summary: 'Delete a project',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  patchUserProjectsId: oc
    .route({
      method: 'PATCH',
      path: '/user/projects/{id}',
      tags: ['user'],
      summary: 'Edit a project',
      successDescription: 'Project',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        card_type: v.optional(
          v.pipe(v.string(), v.description('Card type: "text_only" or "images_and_text"')),
        ),
        description: v.optional(v.string()),
        state: v.optional(StateTypeSchema),
        title: v.optional(v.string()),
      }),
    )
    .output(ProjectSchema),
  getUserProjectsIdColumns: oc
    .route({
      method: 'GET',
      path: '/user/projects/{id}/columns',
      tags: ['user'],
      summary: "List a project's columns",
      successDescription: 'ProjectColumnList',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
    .output(v.array(ProjectColumnSchema)),
  postUserProjectsIdColumns: oc
    .route({
      method: 'POST',
      path: '/user/projects/{id}/columns',
      tags: ['user'],
      summary: 'Create a column in a project',
      successStatus: 201,
      successDescription: 'ProjectColumn',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        color: v.optional(
          v.pipe(v.string(), v.description('Column color in 6-digit hex format, e.g. #FF0000')),
        ),
        title: v.string(),
      }),
    )
    .output(ProjectColumnSchema),
  postUserProjectsIdColumnsMove: oc
    .route({
      method: 'POST',
      path: '/user/projects/{id}/columns/move',
      tags: ['user'],
      summary: "Reorder a project's columns",
      description:
        'Reorders every column of the project at once. The body lists all column IDs in their new order.',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_ids: v.pipe(
          v.array(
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
          v.description('Every column ID of the project, in the desired left-to-right order'),
        ),
      }),
    ),
  getUserProjectsIdColumnsColumnId: oc
    .route({
      method: 'GET',
      path: '/user/projects/{id}/columns/{column_id}',
      tags: ['user'],
      summary: 'Get a project column',
      successDescription: 'ProjectColumn',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ProjectColumnSchema),
  deleteUserProjectsIdColumnsColumnId: oc
    .route({
      method: 'DELETE',
      path: '/user/projects/{id}/columns/{column_id}',
      tags: ['user'],
      summary: 'Delete a project column',
      description:
        'The default column cannot be deleted while it is still the column new issues land in.',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  patchUserProjectsIdColumnsColumnId: oc
    .route({
      method: 'PATCH',
      path: '/user/projects/{id}/columns/{column_id}',
      tags: ['user'],
      summary: 'Edit a project column',
      successDescription: 'ProjectColumn',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        color: v.optional(
          v.pipe(v.string(), v.description('Column color in 6-digit hex format, e.g. #FF0000')),
        ),
        sorting: v.optional(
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
            v.description('Position of the column within the project, between -128 and 127'),
          ),
        ),
        title: v.optional(v.string()),
      }),
    )
    .output(ProjectColumnSchema),
  postUserProjectsIdColumnsColumnIdDefault: oc
    .route({
      method: 'POST',
      path: '/user/projects/{id}/columns/{column_id}/default',
      tags: ['user'],
      summary: "Set a project's default column",
      description: 'The default column is where newly assigned issues land.',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  getUserProjectsIdColumnsColumnIdIssues: oc
    .route({
      method: 'GET',
      path: '/user/projects/{id}/columns/{column_id}/issues',
      tags: ['user'],
      summary: 'List the issues in a project column',
      successDescription: 'IssueList',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
    .output(v.array(IssueSchema)),
  postUserProjectsIdColumnsColumnIdIssuesIssueId: oc
    .route({
      method: 'POST',
      path: '/user/projects/{id}/columns/{column_id}/issues/{issue_id}',
      tags: ['user'],
      summary: 'Add an issue to a project column',
      description:
        'Assigns the issue to the project if it is not a member yet, then places it in the column.',
      successStatus: 201,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issue_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  deleteUserProjectsIdColumnsColumnIdIssuesIssueId: oc
    .route({
      method: 'DELETE',
      path: '/user/projects/{id}/columns/{column_id}/issues/{issue_id}',
      tags: ['user'],
      summary: 'Remove an issue from a project column',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issue_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  postUserProjectsIdIssuesIssueIdMove: oc
    .route({
      method: 'POST',
      path: '/user/projects/{id}/issues/{issue_id}/move',
      tags: ['user'],
      summary: "Move an issue between a project's columns",
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issue_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        column_id: v.pipe(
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
          v.description('Target column to move the issue into'),
        ),
        sorting: v.optional(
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
              'Position within the column, ascending. Omit to append. Negative values sort above\nthe rest, equal values are ordered newest first.',
            ),
          ),
        ),
      }),
    ),
  getUserProjectsIdWorkflows: oc
    .route({
      method: 'GET',
      path: '/user/projects/{id}/workflows',
      tags: ['user'],
      summary: "List a project's workflows",
      successDescription: 'ProjectWorkflowList',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
    .output(v.array(ProjectWorkflowSchema)),
  postUserProjectsIdWorkflows: oc
    .route({
      method: 'POST',
      path: '/user/projects/{id}/workflows',
      tags: ['user'],
      summary: 'Create a project workflow',
      successStatus: 201,
      successDescription: 'ProjectWorkflow',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        actions: v.optional(ProjectWorkflowActionsSchema),
        enabled: v.optional(v.pipe(v.boolean(), v.description('defaults to true'))),
        event: v.string(),
        filters: v.optional(ProjectWorkflowFiltersSchema),
      }),
    )
    .output(ProjectWorkflowSchema),
  getUserProjectsIdWorkflowsWorkflowId: oc
    .route({
      method: 'GET',
      path: '/user/projects/{id}/workflows/{workflow_id}',
      tags: ['user'],
      summary: 'Get a project workflow',
      successDescription: 'ProjectWorkflow',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        workflow_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(ProjectWorkflowSchema),
  deleteUserProjectsIdWorkflowsWorkflowId: oc
    .route({
      method: 'DELETE',
      path: '/user/projects/{id}/workflows/{workflow_id}',
      tags: ['user'],
      summary: 'Delete a project workflow',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        workflow_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
  patchUserProjectsIdWorkflowsWorkflowId: oc
    .route({
      method: 'PATCH',
      path: '/user/projects/{id}/workflows/{workflow_id}',
      tags: ['user'],
      summary: 'Edit a project workflow',
      successDescription: 'ProjectWorkflow',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        workflow_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        actions: v.optional(ProjectWorkflowActionsSchema),
        enabled: v.optional(v.boolean()),
        filters: v.optional(ProjectWorkflowFiltersSchema),
      }),
    )
    .output(ProjectWorkflowSchema),
  getUserRepos: oc
    .route({
      method: 'GET',
      path: '/user/repos',
      tags: ['user'],
      summary: 'List the repos that the authenticated user owns',
      successDescription: 'RepositoryList',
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
    .output(v.array(RepositorySchema)),
  postUserRepos: oc
    .route({
      method: 'POST',
      path: '/user/repos',
      tags: ['user'],
      summary: 'Create a repository',
      successStatus: 201,
      successDescription: 'Repository',
    })
    .input(CreateRepoOptionSchema)
    .output(RepositorySchema),
  getUserSettings: oc
    .route({
      method: 'GET',
      path: '/user/settings',
      tags: ['user'],
      summary: 'Get user settings',
      successDescription: 'UserSettings',
    })
    .output(UserSettingsSchema),
  patchUserSettings: oc
    .route({
      method: 'PATCH',
      path: '/user/settings',
      tags: ['user'],
      summary: 'Update user settings',
      successDescription: 'UserSettings',
    })
    .input(UserSettingsOptionsSchema)
    .output(UserSettingsSchema),
  getUserStarred: oc
    .route({
      method: 'GET',
      path: '/user/starred',
      tags: ['user'],
      summary: 'The repos that the authenticated user has starred',
      successDescription: 'RepositoryList',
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
    .output(v.array(RepositorySchema)),
  getUserStarredOwnerRepo: oc
    .route({
      method: 'GET',
      path: '/user/starred/{owner}/{repo}',
      tags: ['user'],
      summary: 'Whether the authenticated is starring the repo',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ owner: v.string(), repo: v.string() })),
  putUserStarredOwnerRepo: oc
    .route({
      method: 'PUT',
      path: '/user/starred/{owner}/{repo}',
      tags: ['user'],
      summary: 'Star the given repo',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ owner: v.string(), repo: v.string() })),
  deleteUserStarredOwnerRepo: oc
    .route({
      method: 'DELETE',
      path: '/user/starred/{owner}/{repo}',
      tags: ['user'],
      summary: 'Unstar the given repo',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ owner: v.string(), repo: v.string() })),
  getUserStopwatches: oc
    .route({
      method: 'GET',
      path: '/user/stopwatches',
      tags: ['user'],
      summary: 'Get list of all existing stopwatches',
      successDescription: 'StopWatchList',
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
    .output(v.array(StopWatchSchema)),
  getUserSubscriptions: oc
    .route({
      method: 'GET',
      path: '/user/subscriptions',
      tags: ['user'],
      summary: 'List repositories watched by the authenticated user',
      successDescription: 'RepositoryList',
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
    .output(v.array(RepositorySchema)),
  getUserTeams: oc
    .route({
      method: 'GET',
      path: '/user/teams',
      tags: ['user'],
      summary: 'List all the teams a user belongs to',
      successDescription: 'TeamList',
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
    .output(v.array(TeamSchema)),
  getUserTimes: oc
    .route({
      method: 'GET',
      path: '/user/times',
      tags: ['user'],
      summary: "List the current user's tracked times",
      successDescription: 'TrackedTimeList',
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
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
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
      }),
    )
    .output(v.array(TrackedTimeSchema)),
  getUsersSearch: oc
    .route({
      method: 'GET',
      path: '/users/search',
      tags: ['user'],
      summary: 'Search for users',
      successDescription: 'SearchResults of a successful search',
    })
    .input(
      v.object({
        q: v.optional(v.string()),
        uid: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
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
    .output(v.partial(v.object({ data: v.array(UserSchema), ok: v.boolean() }))),
  getUsersUsername: oc
    .route({
      method: 'GET',
      path: '/users/{username}',
      tags: ['user'],
      summary: 'Get a user',
      successDescription: 'User',
    })
    .input(v.object({ username: v.string() }))
    .output(UserSchema),
  getUsersUsernameActivitiesFeeds: oc
    .route({
      method: 'GET',
      path: '/users/{username}/activities/feeds',
      tags: ['user'],
      summary: "List a user's activity feeds",
      successDescription: 'ActivityFeedsList',
    })
    .input(
      v.object({
        username: v.string(),
        'only-performed-by': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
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
    .output(v.array(ActivitySchema)),
  getUsersUsernameFollowers: oc
    .route({
      method: 'GET',
      path: '/users/{username}/followers',
      tags: ['user'],
      summary: "List the given user's followers",
      successDescription: 'UserList',
    })
    .input(
      v.object({
        username: v.string(),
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
    .output(v.array(UserSchema)),
  getUsersUsernameFollowing: oc
    .route({
      method: 'GET',
      path: '/users/{username}/following',
      tags: ['user'],
      summary: 'List the users that the given user is following',
      successDescription: 'UserList',
    })
    .input(
      v.object({
        username: v.string(),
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
    .output(v.array(UserSchema)),
  getUsersUsernameFollowingTarget: oc
    .route({
      method: 'GET',
      path: '/users/{username}/following/{target}',
      tags: ['user'],
      summary: 'Check if one user is following another user',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ username: v.string(), target: v.string() })),
  getUsersUsernameGpgKeys: oc
    .route({
      method: 'GET',
      path: '/users/{username}/gpg_keys',
      tags: ['user'],
      summary: "List the given user's GPG keys",
      successDescription: 'GPGKeyList',
    })
    .input(
      v.object({
        username: v.string(),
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
    .output(v.array(GPGKeySchema)),
  getUsersUsernameHeatmap: oc
    .route({
      method: 'GET',
      path: '/users/{username}/heatmap',
      tags: ['user'],
      summary: "Get a user's heatmap",
      successDescription: 'UserHeatmapData',
    })
    .input(v.object({ username: v.string() }))
    .output(v.array(UserHeatmapDataSchema)),
  getUsersUsernameKeys: oc
    .route({
      method: 'GET',
      path: '/users/{username}/keys',
      tags: ['user'],
      summary: "List the given user's public keys",
      successDescription: 'PublicKeyList',
    })
    .input(
      v.object({
        username: v.string(),
        fingerprint: v.optional(v.string()),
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
    .output(v.array(PublicKeySchema)),
  getUsersUsernameOrgs: oc
    .route({
      method: 'GET',
      path: '/users/{username}/orgs',
      tags: ['organization'],
      summary: "List a user's organizations",
      successDescription: 'OrganizationList',
    })
    .input(
      v.object({
        username: v.string(),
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
    .output(v.array(OrganizationSchema)),
  getUsersUsernameOrgsOrgPermissions: oc
    .route({
      method: 'GET',
      path: '/users/{username}/orgs/{org}/permissions',
      tags: ['organization'],
      summary: 'Get user permissions in organization',
      successDescription: 'OrganizationPermissions',
    })
    .input(v.object({ username: v.string(), org: v.string() }))
    .output(OrganizationPermissionsSchema),
  getUsersUsernameProjects: oc
    .route({
      method: 'GET',
      path: '/users/{username}/projects',
      tags: ['user'],
      summary: "List a user's projects",
      successDescription: 'ProjectList',
    })
    .input(
      v.object({
        username: v.string(),
        state: v.optional(v.optional(v.picklist(['open', 'closed', 'all']), 'open')),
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
    .output(v.array(ProjectSchema)),
  getUsersUsernameRepos: oc
    .route({
      method: 'GET',
      path: '/users/{username}/repos',
      tags: ['user'],
      summary: 'List the repos owned by the given user',
      successDescription: 'RepositoryList',
    })
    .input(
      v.object({
        username: v.string(),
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
    .output(v.array(RepositorySchema)),
  getUsersUsernameStarred: oc
    .route({
      method: 'GET',
      path: '/users/{username}/starred',
      tags: ['user'],
      summary: 'The repos that the given user has starred',
      successDescription: 'RepositoryList',
    })
    .input(
      v.object({
        username: v.string(),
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
    .output(v.array(RepositorySchema)),
  getUsersUsernameSubscriptions: oc
    .route({
      method: 'GET',
      path: '/users/{username}/subscriptions',
      tags: ['user'],
      summary: 'List the repositories watched by a user',
      successDescription: 'RepositoryList',
    })
    .input(
      v.object({
        username: v.string(),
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
    .output(v.array(RepositorySchema)),
  getUsersUsernameTokens: oc
    .route({
      method: 'GET',
      path: '/users/{username}/tokens',
      tags: ['user'],
      summary: "List the authenticated user's access tokens",
      successDescription: 'AccessTokenList represents a list of API access token.',
    })
    .input(
      v.object({
        username: v.string(),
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
    .output(v.array(AccessTokenSchema)),
  postUsersUsernameTokens: oc
    .route({
      method: 'POST',
      path: '/users/{username}/tokens',
      tags: ['user'],
      summary: 'Create an access token',
      successStatus: 201,
      successDescription: 'AccessToken represents an API access token.',
    })
    .input(
      v.object({
        username: v.string(),
        name: v.string(),
        scopes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.metadata({
              examples: [
                [
                  'all',
                  'read:activitypub',
                  'write:commitstatus',
                  'read:issue',
                  'write:misc',
                  'read:notification',
                  'read:organization',
                  'read:package',
                  'read:repository',
                  'read:user',
                ],
              ],
            }),
          ),
        ),
      }),
    )
    .output(AccessTokenSchema),
  deleteUsersUsernameTokensToken: oc
    .route({
      method: 'DELETE',
      path: '/users/{username}/tokens/{token}',
      tags: ['user'],
      summary: 'delete an access token',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(v.object({ username: v.string(), token: v.string() })),
  getVersion: oc
    .route({
      method: 'GET',
      path: '/version',
      tags: ['miscellaneous'],
      summary: 'Returns the version of the Gitea application',
      successDescription: 'ServerVersion',
    })
    .output(ServerVersionSchema),
}

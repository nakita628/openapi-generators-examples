import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'status?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('string'),
        'order?': type('string'),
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
      type({
        'disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .input(type({ runner_id: type('string') }))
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
    .input(type({ runner_id: type('string') })),
  patchAdminActionsRunnersRunnerId: oc
    .route({
      method: 'PATCH',
      path: '/admin/actions/runners/{runner_id}',
      tags: ['admin'],
      summary: 'Update a global runner',
      successDescription: 'Runner',
    })
    .input(type({ runner_id: type('string'), disabled: type('boolean') }))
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
      type({
        'event?': type('string'),
        'branch?': type('string'),
        'status?': type('string'),
        'actor?': type('string'),
        'head_sha?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ActionVariableSchema).array()),
  getAdminActionsVariablesVariablename: oc
    .route({
      method: 'GET',
      path: '/admin/actions/variables/{variablename}',
      tags: ['admin'],
      summary: 'Get an instance-level variable',
      successDescription: 'ActionVariable',
    })
    .input(type({ variablename: type('string') }))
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
      type({
        variablename: type('string'),
        'description?': type('string').describe('Description of the variable to create'),
        value: type('string').describe('Value of the variable to create'),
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
      type({
        variablename: type('string'),
        'description?': type('string').describe('Description of the variable to update'),
        'name?': type('string').describe(
          "New name for the variable. If the field is empty, the variable name won't be updated.",
        ),
        value: type('string').describe('Value of the variable to update'),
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
    .input(type({ variablename: type('string') })),
  getAdminCron: oc
    .route({
      method: 'GET',
      path: '/admin/cron',
      tags: ['admin'],
      summary: 'List cron tasks',
      successDescription: 'CronList',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(CronSchema).array()),
  postAdminCronTask: oc
    .route({
      method: 'POST',
      path: '/admin/cron/{task}',
      tags: ['admin'],
      summary: 'Run cron task',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(type({ task: type('string') })),
  getAdminEmails: oc
    .route({
      method: 'GET',
      path: '/admin/emails',
      tags: ['admin'],
      summary: 'List all emails',
      successDescription: 'EmailList',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(EmailSchema).array()),
  getAdminEmailsSearch: oc
    .route({
      method: 'GET',
      path: '/admin/emails/search',
      tags: ['admin'],
      summary: 'Search all emails',
      successDescription: 'EmailList',
    })
    .input(
      type({
        'q?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(EmailSchema).array()),
  getAdminHooks: oc
    .route({
      method: 'GET',
      path: '/admin/hooks',
      tags: ['admin'],
      summary: "List system's webhooks",
      successDescription: 'HookList',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'type?': type("'system' | 'default' | 'all'"),
      }),
    )
    .output(type(HookSchema).array()),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'active?': type('boolean').describe('Whether the webhook is active and will be triggered'),
        'authorization_header?': type('string').describe(
          'Authorization header to include in webhook requests, omitted keeps the current value unless the url changes',
        ),
        'branch_filter?': type('string').describe(
          'Branch filter pattern to determine which branches trigger the webhook, omitted keeps the current value',
        ),
        'config?': type({ '[string]': 'string' }).describe(
          'Configuration settings for the webhook',
        ),
        'events?': type('string[]').describe(
          'List of events that trigger this webhook, omitted or empty keeps the current events',
        ),
        'name?': type('string').describe('Optional human-readable name'),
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(OrganizationSchema).array()),
  getAdminPackages: oc
    .route({
      method: 'GET',
      path: '/admin/packages',
      tags: ['admin'],
      summary: 'List all packages',
      successDescription: 'PackageList',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'type?': type.enumerated(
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
        ),
        'q?': type('string'),
      }),
    )
    .output(type(PackageSchema).array()),
  getAdminUsers: oc
    .route({
      method: 'GET',
      path: '/admin/users',
      tags: ['admin'],
      summary: 'Search users according filter conditions',
      successDescription: 'UserList',
    })
    .input(
      type({
        'source_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'login_name?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('string'),
        'order?': type('string'),
        'q?': type('string'),
        'visibility?': type('string'),
        'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_admin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_restricted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_2fa_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_prohibit_login?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(UserSchema).array()),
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
      type({
        username: type('string'),
        'purge?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        username: type('string'),
        'active?': type('boolean').describe('Whether the user account is active'),
        'admin?': type('boolean').describe('Whether the user has administrator privileges'),
        'allow_create_organization?': type('boolean').describe(
          'Whether the user can create organizations',
        ),
        'allow_git_hook?': type('boolean').describe('Whether the user can use Git hooks'),
        'allow_import_local?': type('boolean').describe(
          'Whether the user can import local repositories',
        ),
        'description?': type('string').describe("The user's personal description or bio"),
        'email?': type('string.email').describe('The email address of the user'),
        'full_name?': type('string').describe('The full display name of the user'),
        'location?': type('string').describe("The user's location or address"),
        'login_name?': type('string').describe(
          'identifier of the user, provided by the external authenticator (if configured)',
        ),
        'max_repo_creation?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Maximum number of repositories the user can create'),
        'must_change_password?': type('boolean').describe(
          'Whether the user must change password on next login',
        ),
        'password?': type('string').describe('The plain text password for the user'),
        'prohibit_login?': type('boolean').describe(
          'Whether the user is prohibited from logging in',
        ),
        'restricted?': type('boolean').describe(
          'Whether the user has restricted access privileges',
        ),
        source_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The authentication source ID to associate with the user'),
        'type?': UserTypeStringSchema.describe('The user type'),
        'visibility?': VisibilityStringSchema.describe(
          'User visibility level: public, limited, or private',
        ),
        'website?': type('string').describe("The user's personal website URL"),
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
    .input(type({ username: type('string') }))
    .output(type(BadgeSchema).array()),
  postAdminUsersUsernameBadges: oc
    .route({
      method: 'POST',
      path: '/admin/users/{username}/badges',
      tags: ['admin'],
      summary: 'Add a badge to a user',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(type({ username: type('string'), 'badge_slugs?': type('string[]') })),
  deleteAdminUsersUsernameBadges: oc
    .route({
      method: 'DELETE',
      path: '/admin/users/{username}/badges',
      tags: ['admin'],
      summary: 'Remove a badge from a user',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(type({ username: type('string'), 'badge_slugs?': type('string[]') })),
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
      type({
        username: type('string'),
        key: type('string').describe('An armored SSH key to add'),
        'read_only?': type('boolean').describe(
          'Describe if the key has only read access or read/write',
        ),
        title: type('string').describe('Title of the key to add'),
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
      type({
        username: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        username: type('string'),
        'description?': type('string').describe('The description of the organization'),
        'email?': type('string').describe('The email address of the organization'),
        'full_name?': type('string').describe('The full display name of the organization'),
        'location?': type('string').describe('The location of the organization'),
        'repo_admin_change_team_access?': type('boolean').describe(
          'Whether repository administrators can change team access',
        ),
        'visibility?': VisibilityStringSchema.describe(
          'possible values are `public` (default), `limited` or `private`',
        ),
        'website?': type('string').describe('The website URL of the organization'),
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
      type({
        username: type('string'),
        new_username: type('string').describe(
          'New username for this user. This name cannot be in use yet by any other user.',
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
      type({
        username: type('string'),
        'auto_init?': type('boolean').describe(
          'Whether the repository should be auto-initialized?',
        ),
        'default_branch?': type('string').describe(
          'DefaultBranch of the repository (used when initializes and in template)',
        ),
        'description?': type('string').describe('Description of the repository to create'),
        'gitignores?': type('string').describe('Gitignores to use'),
        'issue_labels?': type('string').describe('Label-Set to use'),
        'license?': type('string').describe('License to use'),
        name: type('string').describe('Name of the repository to create'),
        'object_format_name?': ObjectFormatNameSchema.describe(
          'ObjectFormatName of the underlying git repository, empty string for default (sha1)',
        ),
        'private?': type('boolean').describe('Whether the repository is private'),
        'readme?': type('string').describe('Readme of the repository to create'),
        'template?': type('boolean').describe('Whether the repository is template'),
        'trust_model?': type(
          "'default' | 'collaborator' | 'committer' | 'collaboratorcommitter'",
        ).describe('TrustModel of the repository'),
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
    .output(type('string[]')),
  getGitignoreTemplatesName: oc
    .route({
      method: 'GET',
      path: '/gitignore/templates/{name}',
      tags: ['miscellaneous'],
      summary: 'Returns information about a gitignore template',
      successDescription: 'GitignoreTemplateInfo',
    })
    .input(type({ name: type('string') }))
    .output(GitignoreTemplateInfoSchema),
  getLabelTemplates: oc
    .route({
      method: 'GET',
      path: '/label/templates',
      tags: ['miscellaneous'],
      summary: 'Returns a list of all label templates',
      successDescription: 'LabelTemplateList',
    })
    .output(type('string[]')),
  getLabelTemplatesName: oc
    .route({
      method: 'GET',
      path: '/label/templates/{name}',
      tags: ['miscellaneous'],
      summary: 'Returns all labels in a template',
      successDescription: 'LabelTemplateInfo',
    })
    .input(type({ name: type('string') }))
    .output(type(LabelTemplateSchema).array()),
  getLicenses: oc
    .route({
      method: 'GET',
      path: '/licenses',
      tags: ['miscellaneous'],
      summary: 'Returns a list of all license templates',
      successDescription: 'LicenseTemplateList',
    })
    .output(type(LicensesTemplateListEntrySchema).array()),
  getLicensesName: oc
    .route({
      method: 'GET',
      path: '/licenses/{name}',
      tags: ['miscellaneous'],
      summary: 'Returns information about a license template',
      successDescription: 'LicenseTemplateInfo',
    })
    .input(type({ name: type('string') }))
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
    .output(type('string')),
  postMarkdownRaw: oc
    .route({
      method: 'POST',
      path: '/markdown/raw',
      tags: ['miscellaneous'],
      summary: 'Render raw markdown as HTML',
      successDescription: 'MarkdownRender is a rendered markdown document',
    })
    .output(type('string')),
  postMarkup: oc
    .route({
      method: 'POST',
      path: '/markup',
      tags: ['miscellaneous'],
      summary: 'Render a markup document as HTML',
      successDescription: 'MarkupRender is a rendered markup document',
    })
    .input(MarkupOptionSchema)
    .output(type('string')),
  getNotifications: oc
    .route({
      method: 'GET',
      path: '/notifications',
      tags: ['notification'],
      summary: "List users's notification threads",
      successDescription: 'NotificationThreadList',
    })
    .input(
      type({
        'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'status-types?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'subject-type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'issue' | 'pull' | 'commit' | 'repository'").array(),
        ),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(NotificationThreadSchema).array()),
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
      type({
        'last_read_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'all?': type('string'),
        'status-types?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'to-status?': type('string'),
      }),
    )
    .output(type(NotificationThreadSchema).array()),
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
    .input(type({ id: type('string') }))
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
    .input(type({ id: type('string'), 'to-status?': type('string') }))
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
      type({
        org: type('string'),
        'auto_init?': type('boolean').describe(
          'Whether the repository should be auto-initialized?',
        ),
        'default_branch?': type('string').describe(
          'DefaultBranch of the repository (used when initializes and in template)',
        ),
        'description?': type('string').describe('Description of the repository to create'),
        'gitignores?': type('string').describe('Gitignores to use'),
        'issue_labels?': type('string').describe('Label-Set to use'),
        'license?': type('string').describe('License to use'),
        name: type('string').describe('Name of the repository to create'),
        'object_format_name?': ObjectFormatNameSchema.describe(
          'ObjectFormatName of the underlying git repository, empty string for default (sha1)',
        ),
        'private?': type('boolean').describe('Whether the repository is private'),
        'readme?': type('string').describe('Readme of the repository to create'),
        'template?': type('boolean').describe('Whether the repository is template'),
        'trust_model?': type(
          "'default' | 'collaborator' | 'committer' | 'collaboratorcommitter'",
        ).describe('TrustModel of the repository'),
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(OrganizationSchema).array()),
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
    .input(type({ org: type('string') }))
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
    .input(type({ org: type('string') })),
  patchOrgsOrg: oc
    .route({
      method: 'PATCH',
      path: '/orgs/{org}',
      tags: ['organization'],
      summary: 'Edit an organization',
      successDescription: 'Organization',
    })
    .input(
      type({
        org: type('string'),
        'description?': type('string').describe('The description of the organization'),
        'email?': type('string').describe(
          'The email address of the organization; use empty string to clear',
        ),
        'full_name?': type('string').describe('The full display name of the organization'),
        'location?': type('string').describe('The location of the organization'),
        'repo_admin_change_team_access?': type('boolean').describe(
          'Whether repository administrators can change team access',
        ),
        'visibility?': VisibilityStringSchema.describe(
          'possible values are `public`, `limited` or `private`',
        ),
        'website?': type('string').describe('The website URL of the organization'),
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
      type({
        org: type('string'),
        'status?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        org: type('string'),
        'disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .input(type({ org: type('string') })),
  getOrgsOrgActionsRunnersRunnerId: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/actions/runners/{runner_id}',
      tags: ['organization'],
      summary: 'Get an org-level runner',
      successDescription: 'Runner',
    })
    .input(type({ org: type('string'), runner_id: type('string') }))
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
    .input(type({ org: type('string'), runner_id: type('string') })),
  patchOrgsOrgActionsRunnersRunnerId: oc
    .route({
      method: 'PATCH',
      path: '/orgs/{org}/actions/runners/{runner_id}',
      tags: ['organization'],
      summary: 'Update an org-level runner',
      successDescription: 'Runner',
    })
    .input(type({ org: type('string'), runner_id: type('string'), disabled: type('boolean') }))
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
      type({
        org: type('string'),
        'event?': type('string'),
        'branch?': type('string'),
        'status?': type('string'),
        'actor?': type('string'),
        'head_sha?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        org: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(SecretSchema).array()),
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
      type({
        org: type('string'),
        secretname: type('string'),
        data: type('string').describe('Data of the secret to update'),
        'description?': type('string').describe('Description of the secret to update'),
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
    .input(type({ org: type('string'), secretname: type('string') })),
  getOrgsOrgActionsVariables: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/actions/variables',
      tags: ['organization'],
      summary: 'Get an org-level variables list',
      successDescription: 'VariableList',
    })
    .input(
      type({
        org: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ActionVariableSchema).array()),
  getOrgsOrgActionsVariablesVariablename: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/actions/variables/{variablename}',
      tags: ['organization'],
      summary: 'Get an org-level variable',
      successDescription: 'ActionVariable',
    })
    .input(type({ org: type('string'), variablename: type('string') }))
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
      type({
        org: type('string'),
        variablename: type('string'),
        'description?': type('string').describe('Description of the variable to create'),
        value: type('string').describe('Value of the variable to create'),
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
      type({
        org: type('string'),
        variablename: type('string'),
        'description?': type('string').describe('Description of the variable to update'),
        'name?': type('string').describe(
          "New name for the variable. If the field is empty, the variable name won't be updated.",
        ),
        value: type('string').describe('Value of the variable to update'),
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
    .input(type({ org: type('string'), variablename: type('string') }))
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
      type({
        org: type('string'),
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ActivitySchema).array()),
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
      type({
        org: type('string'),
        'image?': type('string').describe('image must be base64 encoded'),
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
    .input(type({ org: type('string') })),
  getOrgsOrgBlocks: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/blocks',
      tags: ['organization'],
      summary: 'List users blocked by the organization',
      successDescription: 'UserList',
    })
    .input(
      type({
        org: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UserSchema).array()),
  getOrgsOrgBlocksUsername: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/blocks/{username}',
      tags: ['organization'],
      summary: 'Check if a user is blocked by the organization',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(type({ org: type('string'), username: type('string') })),
  putOrgsOrgBlocksUsername: oc
    .route({
      method: 'PUT',
      path: '/orgs/{org}/blocks/{username}',
      tags: ['organization'],
      summary: 'Block a user',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(type({ org: type('string'), username: type('string'), 'note?': type('string') })),
  deleteOrgsOrgBlocksUsername: oc
    .route({
      method: 'DELETE',
      path: '/orgs/{org}/blocks/{username}',
      tags: ['organization'],
      summary: 'Unblock a user',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(type({ org: type('string'), username: type('string') })),
  getOrgsOrgHooks: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/hooks',
      tags: ['organization'],
      summary: "List an organization's webhooks",
      successDescription: 'HookList',
    })
    .input(
      type({
        org: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(HookSchema).array()),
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
      type({
        org: type('string'),
        'active?': type('boolean').describe('Whether the webhook should be active upon creation'),
        'authorization_header?': type('string').describe(
          'Authorization header to include in webhook requests',
        ),
        'branch_filter?': type('string').describe(
          'Branch filter pattern to determine which branches trigger the webhook',
        ),
        config: CreateHookOptionConfigSchema,
        'events?': type('string[]').describe('List of events that will trigger this webhook'),
        'name?': type('string').describe('Optional human-readable name for the webhook'),
        type: type(
          "'dingtalk' | 'discord' | 'gitea' | 'gogs' | 'msteams' | 'slack' | 'telegram' | 'feishu' | 'wechatwork' | 'packagist'",
        ).describe('The type of the webhook to create'),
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
      type({
        org: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        org: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        org: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'active?': type('boolean').describe('Whether the webhook is active and will be triggered'),
        'authorization_header?': type('string').describe(
          'Authorization header to include in webhook requests, omitted keeps the current value unless the url changes',
        ),
        'branch_filter?': type('string').describe(
          'Branch filter pattern to determine which branches trigger the webhook, omitted keeps the current value',
        ),
        'config?': type({ '[string]': 'string' }).describe(
          'Configuration settings for the webhook',
        ),
        'events?': type('string[]').describe(
          'List of events that trigger this webhook, omitted or empty keeps the current events',
        ),
        'name?': type('string').describe('Optional human-readable name'),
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
      type({
        org: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(LabelSchema).array()),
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
      type({
        org: type('string'),
        color: type('string'),
        'description?': type('string').describe(
          "Description provides additional context about the label's purpose",
        ),
        'exclusive?': type('boolean'),
        'is_archived?': type('boolean'),
        name: type('string').describe('Name is the display name for the new label'),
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
    .input(type({ org: type('string'), id: type('string') }))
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
    .input(type({ org: type('string'), id: type('string') })),
  patchOrgsOrgLabelsId: oc
    .route({
      method: 'PATCH',
      path: '/orgs/{org}/labels/{id}',
      tags: ['organization'],
      summary: 'Update a label',
      successDescription: 'Label',
    })
    .input(
      type({
        org: type('string'),
        id: type('string'),
        'color?': type('string'),
        'description?': type('string').describe(
          "Description provides additional context about the label's purpose",
        ),
        'exclusive?': type('boolean'),
        'is_archived?': type('boolean'),
        'name?': type('string').describe('Name is the new display name for the label'),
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
      type({
        org: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UserSchema).array()),
  getOrgsOrgMembersUsername: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/members/{username}',
      tags: ['organization'],
      summary: 'Check if a user is a member of an organization',
      successStatus: 204,
      successDescription: 'user is a member',
    })
    .input(type({ org: type('string'), username: type('string') })),
  deleteOrgsOrgMembersUsername: oc
    .route({
      method: 'DELETE',
      path: '/orgs/{org}/members/{username}',
      tags: ['organization'],
      summary: 'Remove a member from an organization',
      successStatus: 204,
      successDescription: 'member removed',
    })
    .input(type({ org: type('string'), username: type('string') })),
  getOrgsOrgProjects: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/projects',
      tags: ['organization'],
      summary: "List an organization's projects",
      successDescription: 'ProjectList',
    })
    .input(
      type({
        org: type('string'),
        'state?': type("'open' | 'closed' | 'all'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ProjectSchema).array()),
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
      type({
        org: type('string'),
        'card_type?': type('string').describe('Card type: "text_only" or "images_and_text"'),
        'description?': type('string'),
        'template_type?': type('string').describe(
          'Template type: "none", "basic_kanban" or "bug_triage"',
        ),
        title: type('string'),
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
      type({
        org: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        org: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        org: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'card_type?': type('string').describe('Card type: "text_only" or "images_and_text"'),
        'description?': type('string'),
        'state?': StateTypeSchema,
        'title?': type('string'),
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
      type({
        org: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ProjectColumnSchema).array()),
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
      type({
        org: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'color?': type('string').describe('Column color in 6-digit hex format, e.g. #FF0000'),
        title: type('string'),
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
      type({
        org: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_ids: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Every column ID of the project, in the desired left-to-right order'),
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
      type({
        org: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        org: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        org: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'color?': type('string').describe('Column color in 6-digit hex format, e.g. #FF0000'),
        'sorting?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Position of the column within the project, between -128 and 127'),
        'title?': type('string'),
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
      type({
        org: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        org: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(IssueSchema).array()),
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
      type({
        org: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        issue_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        org: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        issue_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        org: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        issue_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Target column to move the issue into'),
        'sorting?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Position within the column, ascending. Omit to append. Negative values sort above\nthe rest, equal values are ordered newest first.',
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
      type({
        org: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ProjectWorkflowSchema).array()),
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
      type({
        org: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'actions?': ProjectWorkflowActionsSchema,
        'enabled?': type('boolean').describe('defaults to true'),
        event: type('string'),
        'filters?': ProjectWorkflowFiltersSchema,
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
      type({
        org: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        workflow_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        org: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        workflow_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        org: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        workflow_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'actions?': ProjectWorkflowActionsSchema,
        'enabled?': type('boolean'),
        'filters?': ProjectWorkflowFiltersSchema,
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
      type({
        org: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UserSchema).array()),
  getOrgsOrgPublicMembersUsername: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/public_members/{username}',
      tags: ['organization'],
      summary: 'Check if a user is a public member of an organization',
      successStatus: 204,
      successDescription: 'user is a public member',
    })
    .input(type({ org: type('string'), username: type('string') })),
  putOrgsOrgPublicMembersUsername: oc
    .route({
      method: 'PUT',
      path: '/orgs/{org}/public_members/{username}',
      tags: ['organization'],
      summary: "Publicize a user's membership",
      successStatus: 204,
      successDescription: 'membership publicized',
    })
    .input(type({ org: type('string'), username: type('string') })),
  deleteOrgsOrgPublicMembersUsername: oc
    .route({
      method: 'DELETE',
      path: '/orgs/{org}/public_members/{username}',
      tags: ['organization'],
      summary: "Conceal a user's membership",
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(type({ org: type('string'), username: type('string') })),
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
      type({
        org: type('string'),
        new_name: type('string').describe(
          'New username for this org. This name cannot be in use yet by any other user.',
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
      type({
        org: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(RepositorySchema).array()),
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
      type({
        org: type('string'),
        'auto_init?': type('boolean').describe(
          'Whether the repository should be auto-initialized?',
        ),
        'default_branch?': type('string').describe(
          'DefaultBranch of the repository (used when initializes and in template)',
        ),
        'description?': type('string').describe('Description of the repository to create'),
        'gitignores?': type('string').describe('Gitignores to use'),
        'issue_labels?': type('string').describe('Label-Set to use'),
        'license?': type('string').describe('License to use'),
        name: type('string').describe('Name of the repository to create'),
        'object_format_name?': ObjectFormatNameSchema.describe(
          'ObjectFormatName of the underlying git repository, empty string for default (sha1)',
        ),
        'private?': type('boolean').describe('Whether the repository is private'),
        'readme?': type('string').describe('Readme of the repository to create'),
        'template?': type('boolean').describe('Whether the repository is template'),
        'trust_model?': type(
          "'default' | 'collaborator' | 'committer' | 'collaboratorcommitter'",
        ).describe('TrustModel of the repository'),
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
    .input(type({ org: type('string') })),
  getOrgsOrgTeams: oc
    .route({
      method: 'GET',
      path: '/orgs/{org}/teams',
      tags: ['organization'],
      summary: "List an organization's teams",
      successDescription: 'TeamList',
    })
    .input(
      type({
        org: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(TeamSchema).array()),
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
      type({
        org: type('string'),
        'can_create_org_repo?': type('boolean').describe(
          'Whether the team can create repositories in the organization',
        ),
        'description?': type('string').describe('The description of the team'),
        'includes_all_repositories?': type('boolean').describe(
          'Whether the team has access to all repositories in the organization',
        ),
        name: type('string'),
        'permission?': RepoWritePermissionSchema.describe(
          'All units have this permission (read/write/admin)',
        ),
        'units?': type('string[]').describe(
          'Deprecated: This variable should be replaced by UnitsMap and will be dropped in later versions.',
        ),
        'units_map?': type({ '[string]': 'string' }),
        'visibility?': TeamVisibilitySchema.describe(
          'Team visibility within the organization. Defaults to the instance\'s default team visibility, "private" unless configured.',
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
      type({
        org: type('string'),
        'q?': type('string'),
        'include_desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': type(TeamSchema).array(), 'ok?': 'boolean' })),
  getPackagesOwner: oc
    .route({
      method: 'GET',
      path: '/packages/{owner}',
      tags: ['package'],
      summary: 'Gets all packages of an owner',
      successDescription: 'PackageList',
    })
    .input(
      type({
        owner: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'type?': type.enumerated(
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
        ),
        'q?': type('string'),
      }),
    )
    .output(type(PackageSchema).array()),
  getPackagesOwnerTypeName: oc
    .route({
      method: 'GET',
      path: '/packages/{owner}/{type}/{name}',
      tags: ['package'],
      summary: 'Gets all versions of a package',
      successDescription: 'PackageList',
    })
    .input(
      type({
        owner: type('string'),
        type: type('string'),
        name: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(PackageSchema).array()),
  deletePackagesOwnerTypeName: oc
    .route({
      method: 'DELETE',
      path: '/packages/{owner}/{type}/{name}',
      tags: ['package'],
      summary: 'Delete a package',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(type({ owner: type('string'), type: type('string'), name: type('string') })),
  getPackagesOwnerTypeNameLatest: oc
    .route({
      method: 'GET',
      path: '/packages/{owner}/{type}/{name}/-/latest',
      tags: ['package'],
      summary: 'Gets the latest version of a package',
      successDescription: 'Package',
    })
    .input(type({ owner: type('string'), type: type('string'), name: type('string') }))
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
      type({
        owner: type('string'),
        type: type('string'),
        name: type('string'),
        repo_name: type('string'),
      }),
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
    .input(type({ owner: type('string'), type: type('string'), name: type('string') })),
  getPackagesOwnerTypeNameVersion: oc
    .route({
      method: 'GET',
      path: '/packages/{owner}/{type}/{name}/{version}',
      tags: ['package'],
      summary: 'Gets a package',
      successDescription: 'Package',
    })
    .input(
      type({
        owner: type('string'),
        type: type('string'),
        name: type('string'),
        version: type('string'),
      }),
    )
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
      type({
        owner: type('string'),
        type: type('string'),
        name: type('string'),
        version: type('string'),
      }),
    ),
  getPackagesOwnerTypeNameVersionFiles: oc
    .route({
      method: 'GET',
      path: '/packages/{owner}/{type}/{name}/{version}/files',
      tags: ['package'],
      summary: 'Gets all files of a package',
      successDescription: 'PackageFileList',
    })
    .input(
      type({
        owner: type('string'),
        type: type('string'),
        name: type('string'),
        version: type('string'),
      }),
    )
    .output(type(PackageFileSchema).array()),
  getReposIssuesSearch: oc
    .route({
      method: 'GET',
      path: '/repos/issues/search',
      tags: ['issue'],
      summary: 'Search for issues across the repositories that the user has access to',
      successDescription: 'IssueList',
    })
    .input(
      type({
        'state?': type("'open' | 'closed' | 'all'"),
        'labels?': type('string'),
        'milestones?': type('string'),
        'q?': type('string'),
        'type?': type("'issues' | 'pulls'"),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'assigned?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'created?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'mentioned?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'review_requested?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'reviewed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'owner?': type('string'),
        'created_by?': type('string'),
        'team?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    )
    .output(type(IssueSchema).array()),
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
      type({
        'q?': type('string'),
        'topic?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeDesc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'uid?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'priority_owner_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'team_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'starredBy?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'private?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_private?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'template?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'mode?': type('string'),
        'exclusive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort?': type('string'),
        'order?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
    .input(type({ owner: type('string'), repo: type('string') }))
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
    .input(type({ owner: type('string'), repo: type('string') })),
  patchReposOwnerRepo: oc
    .route({
      method: 'PATCH',
      path: '/repos/{owner}/{repo}',
      tags: ['repository'],
      summary: "Edit a repository's properties. Only fields that are set will be changed.",
      successDescription: 'Repository',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        'allow_fast_forward_only_merge?': type('boolean').describe(
          'either `true` to allow fast-forward-only merging pull requests, or `false` to prevent fast-forward-only merging.',
        ),
        'allow_manual_merge?': type('boolean').describe(
          'either `true` to allow mark pr as merged manually, or `false` to prevent it.',
        ),
        'allow_merge_commits?': type('boolean').describe(
          'either `true` to allow merging pull requests with a merge commit, or `false` to prevent merging pull requests with merge commits.',
        ),
        'allow_merge_update?': type('boolean').describe(
          'either `true` to allow updating pull request branch by merge, or `false` to prevent it.',
        ),
        'allow_rebase?': type('boolean').describe(
          'either `true` to allow rebase-merging pull requests, or `false` to prevent rebase-merging.',
        ),
        'allow_rebase_explicit?': type('boolean').describe(
          'either `true` to allow rebase with explicit merge commits (--no-ff), or `false` to prevent rebase with explicit merge commits.',
        ),
        'allow_rebase_update?': type('boolean').describe(
          'either `true` to allow updating pull request branch by rebase, or `false` to prevent it.',
        ),
        'allow_squash_merge?': type('boolean').describe(
          'either `true` to allow squash-merging pull requests, or `false` to prevent squash-merging.',
        ),
        'archived?': type('boolean').describe('set to `true` to archive this repository.'),
        'autodetect_manual_merge?': type('boolean').describe(
          'either `true` to enable AutodetectManualMerge, or `false` to prevent it. Note: In some special cases, misjudgments can occur.',
        ),
        'default_allow_maintainer_edit?': type('boolean').describe(
          'set to `true` to allow edits from maintainers by default',
        ),
        'default_branch?': type('string').describe('sets the default branch for this repository.'),
        'default_delete_branch_after_merge?': type('boolean').describe(
          'set to `true` to delete pr branch after merge by default',
        ),
        'default_merge_style?': type('string').describe(
          'set to a merge style to be used by this repository: "merge", "rebase", "rebase-merge", "squash", or "fast-forward-only".',
        ),
        'default_update_style?': type('string').describe(
          'set to an update style to be used by this repository: "merge" or "rebase".',
        ),
        'description?': type('string').describe('a short description of the repository.'),
        'enable_prune?': type('boolean').describe(
          'enable prune - remove obsolete remote-tracking references when mirroring',
        ),
        'external_tracker?': ExternalTrackerSchema,
        'external_wiki?': ExternalWikiSchema,
        'has_actions?': type('boolean').describe(
          'either `true` to enable actions unit, or `false` to disable them.',
        ),
        'has_code?': type('boolean').describe(
          'either `true` to enable code for this repository or `false` to disable it.',
        ),
        'has_issues?': type('boolean').describe(
          'either `true` to enable issues for this repository or `false` to disable them.',
        ),
        'has_packages?': type('boolean').describe(
          'either `true` to enable packages unit, or `false` to disable them.',
        ),
        'has_projects?': type('boolean').describe(
          'either `true` to enable project unit, or `false` to disable them.',
        ),
        'has_pull_requests?': type('boolean').describe(
          'either `true` to allow pull requests, or `false` to prevent pull request.',
        ),
        'has_releases?': type('boolean').describe(
          'either `true` to enable releases unit, or `false` to disable them.',
        ),
        'has_wiki?': type('boolean').describe(
          'either `true` to enable the wiki for this repository or `false` to disable it.',
        ),
        'ignore_whitespace_conflicts?': type('boolean').describe(
          'either `true` to ignore whitespace for conflicts, or `false` to not ignore whitespace.',
        ),
        'internal_tracker?': InternalTrackerSchema,
        'mirror_interval?': type('string').describe(
          'set to a string like `8h30m0s` to set the mirror interval time',
        ),
        'mirror_password?': type('string').describe(
          'authentication password for the remote repository (mirrors)',
        ),
        'mirror_token?': type('string').describe(
          'authentication token for the remote repository (mirrors)',
        ),
        'mirror_username?': type('string').describe(
          'authentication username for the remote repository (mirrors)',
        ),
        'name?': type('string').describe('name of the repository'),
        'private?': type('boolean').describe(
          'either `true` to make the repository private or `false` to make it public.\nNote: you will get a 422 error if the organization restricts changing repository visibility to organization\nowners and a non-owner tries to change the value of private.',
        ),
        'projects_mode?': type('string').describe(
          '`repo` to only allow repo-level projects, `owner` to only allow owner projects, `all` to allow both.',
        ),
        'pull_requests_creation_restriction?': type('string').describe(
          'who is allowed to create pull requests: "reader" (default, any user with read access), "member" (must be a collaborator with read access) or "writer" (must be a collaborator with write access).',
        ),
        'squash_merge_commit_message?': type('string').describe(
          'set the default squash merge commit message body: "PR_BODY", "COMMIT_MESSAGES", or "BLANK".',
        ),
        'template?': type('boolean').describe(
          'either `true` to make this repository a template or `false` to make it a normal repository',
        ),
        'website?': type('string').describe('a URL with more information about the repository.'),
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
    .input(type({ owner: type('string'), repo: type('string'), 'name?': type('string') }))
    .output(ActionArtifactsResponseSchema),
  getReposOwnerRepoActionsArtifactsArtifactId: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/actions/artifacts/{artifact_id}',
      tags: ['repository'],
      summary: 'Gets a specific artifact for a workflow run',
      successDescription: 'Artifact',
    })
    .input(type({ owner: type('string'), repo: type('string'), artifact_id: type('string') }))
    .output(ActionArtifactSchema),
  deleteReposOwnerRepoActionsArtifactsArtifactId: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/actions/artifacts/{artifact_id}',
      tags: ['repository'],
      summary: 'Deletes a specific artifact for a workflow run',
      successStatus: 204,
    })
    .input(type({ owner: type('string'), repo: type('string'), artifact_id: type('string') })),
  getReposOwnerRepoActionsArtifactsArtifactIdZip: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/actions/artifacts/{artifact_id}/zip',
      tags: ['repository'],
      summary: 'Downloads a specific artifact for a workflow run redirects to blob url',
    })
    .input(type({ owner: type('string'), repo: type('string'), artifact_id: type('string') })),
  getReposOwnerRepoActionsJobs: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/actions/jobs',
      tags: ['repository'],
      summary: 'Lists all jobs for a repository',
      successDescription: 'WorkflowJobsList',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        'status?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('string'),
        'order?': type('string'),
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
    .input(type({ owner: type('string'), repo: type('string'), job_id: type('string') }))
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
      type({
        owner: type('string'),
        repo: type('string'),
        job_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        owner: type('string'),
        repo: type('string'),
        'disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .input(type({ owner: type('string'), repo: type('string') })),
  getReposOwnerRepoActionsRunnersRunnerId: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/actions/runners/{runner_id}',
      tags: ['repository'],
      summary: 'Get a repo-level runner',
      successDescription: 'Runner',
    })
    .input(type({ owner: type('string'), repo: type('string'), runner_id: type('string') }))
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
    .input(type({ owner: type('string'), repo: type('string'), runner_id: type('string') })),
  patchReposOwnerRepoActionsRunnersRunnerId: oc
    .route({
      method: 'PATCH',
      path: '/repos/{owner}/{repo}/actions/runners/{runner_id}',
      tags: ['repository'],
      summary: 'Update a repo-level runner',
      successDescription: 'Runner',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        runner_id: type('string'),
        disabled: type('boolean'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        'event?': type('string'),
        'branch?': type('string'),
        'status?': type('string'),
        'actor?': type('string'),
        'head_sha?': type('string'),
        'exclude_pull_requests?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        owner: type('string'),
        repo: type('string'),
        run: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        owner: type('string'),
        repo: type('string'),
        run: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        owner: type('string'),
        repo: type('string'),
        run: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        owner: type('string'),
        repo: type('string'),
        run: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        run: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        attempt: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        owner: type('string'),
        repo: type('string'),
        run: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        attempt: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        owner: type('string'),
        repo: type('string'),
        run: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        owner: type('string'),
        repo: type('string'),
        run: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        owner: type('string'),
        repo: type('string'),
        run: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('string'),
        'order?': type('string'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        run: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        job_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        owner: type('string'),
        repo: type('string'),
        run: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        owner: type('string'),
        repo: type('string'),
        run: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        owner: type('string'),
        repo: type('string'),
        run: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        owner: type('string'),
        repo: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(SecretSchema).array()),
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
      type({
        owner: type('string'),
        repo: type('string'),
        secretname: type('string'),
        data: type('string').describe('Data of the secret to update'),
        'description?': type('string').describe('Description of the secret to update'),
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
    .input(type({ owner: type('string'), repo: type('string'), secretname: type('string') })),
  getReposOwnerRepoActionsTasks: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/actions/tasks',
      tags: ['repository'],
      summary: "List a repository's action tasks",
      successDescription: 'TasksList',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        owner: type('string'),
        repo: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ActionVariableSchema).array()),
  getReposOwnerRepoActionsVariablesVariablename: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/actions/variables/{variablename}',
      tags: ['repository'],
      summary: 'Get a repo-level variable',
      successDescription: 'ActionVariable',
    })
    .input(type({ owner: type('string'), repo: type('string'), variablename: type('string') }))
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
      type({
        owner: type('string'),
        repo: type('string'),
        variablename: type('string'),
        'description?': type('string').describe('Description of the variable to create'),
        value: type('string').describe('Value of the variable to create'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        variablename: type('string'),
        'description?': type('string').describe('Description of the variable to update'),
        'name?': type('string').describe(
          "New name for the variable. If the field is empty, the variable name won't be updated.",
        ),
        value: type('string').describe('Value of the variable to update'),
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
    .input(type({ owner: type('string'), repo: type('string'), variablename: type('string') }))
    .output(ActionVariableSchema),
  getReposOwnerRepoActionsWorkflows: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/actions/workflows',
      tags: ['repository'],
      summary: 'List repository workflows',
      successDescription: 'ActionWorkflowList',
    })
    .input(type({ owner: type('string'), repo: type('string') }))
    .output(ActionWorkflowResponseSchema),
  getReposOwnerRepoActionsWorkflowsWorkflowId: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/actions/workflows/{workflow_id}',
      tags: ['repository'],
      summary: 'Get a workflow',
      successDescription: 'ActionWorkflow',
    })
    .input(type({ owner: type('string'), repo: type('string'), workflow_id: type('string') }))
    .output(ActionWorkflowSchema),
  putReposOwnerRepoActionsWorkflowsWorkflowIdDisable: oc
    .route({
      method: 'PUT',
      path: '/repos/{owner}/{repo}/actions/workflows/{workflow_id}/disable',
      tags: ['repository'],
      summary: 'Disable a workflow',
      successStatus: 204,
    })
    .input(type({ owner: type('string'), repo: type('string'), workflow_id: type('string') })),
  postReposOwnerRepoActionsWorkflowsWorkflowIdDispatches: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/actions/workflows/{workflow_id}/dispatches',
      tags: ['repository'],
      summary: 'Create a workflow dispatch event',
      successDescription: 'RunDetails',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        workflow_id: type('string'),
        'return_run_details?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'scoped_workflow_source_repo_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'inputs?': type({ '[string]': 'string' }),
        ref: type('string'),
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
    .input(type({ owner: type('string'), repo: type('string'), workflow_id: type('string') })),
  getReposOwnerRepoActionsWorkflowsWorkflowIdRuns: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/actions/workflows/{workflow_id}/runs',
      tags: ['repository'],
      summary: 'List runs for a workflow',
      successDescription: 'WorkflowRunsList',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        workflow_id: type('string'),
        'event?': type('string'),
        'branch?': type('string'),
        'status?': type('string'),
        'actor?': type('string'),
        'head_sha?': type('string'),
        'exclude_pull_requests?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'scoped_workflow_source_repo_id?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        owner: type('string'),
        repo: type('string'),
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ActivitySchema).array()),
  getReposOwnerRepoArchiveArchive: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/archive/{archive}',
      tags: ['repository'],
      summary: 'Get an archive of a repository',
      successDescription: 'success',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        archive: type('string'),
        'path?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    .input(type({ owner: type('string'), repo: type('string') }))
    .output(type(UserSchema).array()),
  getReposOwnerRepoAssigneesAssignee: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/assignees/{assignee}',
      tags: ['repository'],
      summary: 'Check if a user can be assigned to issues in a repository',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(type({ owner: type('string'), repo: type('string'), assignee: type('string') })),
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
      type({
        owner: type('string'),
        repo: type('string'),
        'image?': type('string').describe('image must be base64 encoded'),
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
    .input(type({ owner: type('string'), repo: type('string') })),
  getReposOwnerRepoBranchProtections: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/branch_protections',
      tags: ['repository'],
      summary: 'List branch protections for a repository',
      successDescription: 'BranchProtectionList',
    })
    .input(type({ owner: type('string'), repo: type('string') }))
    .output(type(BranchProtectionSchema).array()),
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
      type({
        owner: type('string'),
        repo: type('string'),
        'approvals_whitelist_teams?': type('string[]'),
        'approvals_whitelist_username?': type('string[]'),
        'block_admin_merge_override?': type('boolean'),
        'block_on_codeowner_reviews?': type('boolean'),
        'block_on_official_review_requests?': type('boolean'),
        'block_on_outdated_branch?': type('boolean'),
        'block_on_rejected_reviews?': type('boolean'),
        'branch_name?': type('string'),
        'bypass_allowlist_teams?': type('string[]'),
        'bypass_allowlist_usernames?': type('string[]'),
        'deletion_allowlist_teams?': type('string[]'),
        'deletion_allowlist_usernames?': type('string[]'),
        'dismiss_stale_approvals?': type('boolean'),
        'enable_approvals_whitelist?': type('boolean'),
        'enable_bypass_allowlist?': type('boolean'),
        'enable_deletion?': type('boolean'),
        'enable_deletion_allowlist?': type('boolean'),
        'enable_force_push?': type('boolean'),
        'enable_force_push_allowlist?': type('boolean').describe(
          'EnableForcePushAllowlist only takes effect when enable_force_push is true',
        ),
        'enable_merge_whitelist?': type('boolean'),
        'enable_push?': type('boolean'),
        'enable_push_whitelist?': type('boolean'),
        'enable_status_check?': type('boolean'),
        'force_push_allowlist_deploy_keys?': type('boolean'),
        'force_push_allowlist_teams?': type('string[]'),
        'force_push_allowlist_usernames?': type('string[]'),
        'ignore_stale_approvals?': type('boolean'),
        'merge_queue?': BranchProtectionMergeQueueOptionSchema,
        'merge_whitelist_teams?': type('string[]'),
        'merge_whitelist_usernames?': type('string[]'),
        'priority?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'protected_file_patterns?': type('string'),
        'push_whitelist_deploy_keys?': type('boolean'),
        'push_whitelist_teams?': type('string[]'),
        'push_whitelist_usernames?': type('string[]'),
        'require_merge_queue?': type('boolean'),
        'require_signed_commits?': type('boolean'),
        'required_approvals?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'rule_name?': type('string'),
        'status_check_contexts?': type('string[]'),
        'unprotected_file_patterns?': type('string'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        'ids?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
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
    .input(type({ owner: type('string'), repo: type('string'), name: type('string') }))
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
    .input(type({ owner: type('string'), repo: type('string'), name: type('string') })),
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
      type({
        owner: type('string'),
        repo: type('string'),
        name: type('string'),
        'approvals_whitelist_teams?': type('string[]'),
        'approvals_whitelist_username?': type('string[]'),
        'block_admin_merge_override?': type('boolean'),
        'block_on_codeowner_reviews?': type('boolean'),
        'block_on_official_review_requests?': type('boolean'),
        'block_on_outdated_branch?': type('boolean'),
        'block_on_rejected_reviews?': type('boolean'),
        'bypass_allowlist_teams?': type('string[]'),
        'bypass_allowlist_usernames?': type('string[]'),
        'deletion_allowlist_teams?': type('string[]'),
        'deletion_allowlist_usernames?': type('string[]'),
        'dismiss_stale_approvals?': type('boolean'),
        'enable_approvals_whitelist?': type('boolean'),
        'enable_bypass_allowlist?': type('boolean'),
        'enable_deletion?': type('boolean'),
        'enable_deletion_allowlist?': type('boolean'),
        'enable_force_push?': type('boolean'),
        'enable_force_push_allowlist?': type('boolean'),
        'enable_merge_whitelist?': type('boolean'),
        'enable_push?': type('boolean'),
        'enable_push_whitelist?': type('boolean'),
        'enable_status_check?': type('boolean'),
        'force_push_allowlist_deploy_keys?': type('boolean'),
        'force_push_allowlist_teams?': type('string[]'),
        'force_push_allowlist_usernames?': type('string[]'),
        'ignore_stale_approvals?': type('boolean'),
        'merge_queue?': BranchProtectionMergeQueueOptionSchema,
        'merge_whitelist_teams?': type('string[]'),
        'merge_whitelist_usernames?': type('string[]'),
        'priority?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'protected_file_patterns?': type('string'),
        'push_whitelist_deploy_keys?': type('boolean'),
        'push_whitelist_teams?': type('string[]'),
        'push_whitelist_usernames?': type('string[]'),
        'require_merge_queue?': type('boolean'),
        'require_signed_commits?': type('boolean'),
        'required_approvals?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'status_check_contexts?': type('string[]'),
        'unprotected_file_patterns?': type('string'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'q?': type('string'),
      }),
    )
    .output(type(BranchSchema).array()),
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
      type({
        owner: type('string'),
        repo: type('string'),
        new_branch_name: type('string').describe('Name of the branch to create'),
        'old_branch_name?': type('string').describe('Name of the old branch to create from'),
        'old_ref_name?': type('string').describe(
          'Name of the old branch/tag/commit to create from',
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
    .input(type({ owner: type('string'), repo: type('string'), branch: type('string') }))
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
      type({
        owner: type('string'),
        repo: type('string'),
        branch: type('string'),
        'force?': type('boolean').describe('Force update even if the change is not a fast-forward'),
        new_commit_id: type('string').describe(
          'New commit SHA (or any ref) the branch should point to',
        ),
        'old_commit_id?': type('string').describe(
          'Expected old commit SHA of the branch; if provided it must match the current tip',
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
    .input(type({ owner: type('string'), repo: type('string'), branch: type('string') })),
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
      type({
        owner: type('string'),
        repo: type('string'),
        branch: type('string'),
        name: type('string').describe('New branch name'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        q: type('string'),
        'ref?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        owner: type('string'),
        repo: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UserSchema).array()),
  getReposOwnerRepoCollaboratorsCollaborator: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/collaborators/{collaborator}',
      tags: ['repository'],
      summary: 'Check if a user is a collaborator of a repository',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(type({ owner: type('string'), repo: type('string'), collaborator: type('string') })),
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
      type({
        owner: type('string'),
        repo: type('string'),
        collaborator: type('string'),
        'permission?': RepoWritePermissionSchema.describe(
          'Permission level to grant the collaborator',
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
    .input(type({ owner: type('string'), repo: type('string'), collaborator: type('string') })),
  getReposOwnerRepoCollaboratorsCollaboratorPermission: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/collaborators/{collaborator}/permission',
      tags: ['repository'],
      summary: 'Get repository permissions for a user',
      successDescription: 'RepoCollaboratorPermission',
    })
    .input(type({ owner: type('string'), repo: type('string'), collaborator: type('string') }))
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
      type({
        owner: type('string'),
        repo: type('string'),
        'sha?': type('string'),
        'path?': type('string'),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'stat?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'verification?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'files?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'not?': type('string'),
      }),
    )
    .output(type(CommitSchema).array()),
  getReposOwnerRepoCommitsRefStatus: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/commits/{ref}/status',
      tags: ['repository'],
      summary: "Get a commit's combined status, by branch/tag/commit reference",
      successDescription: 'CombinedStatus',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        ref: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        owner: type('string'),
        repo: type('string'),
        ref: type('string'),
        'sort?': type("'oldest' | 'recentupdate' | 'leastupdate' | 'leastindex' | 'highestindex'"),
        'state?': type("'pending' | 'success' | 'error' | 'failure' | 'warning'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(CommitStatusSchema).array()),
  getReposOwnerRepoCommitsShaPull: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/commits/{sha}/pull',
      tags: ['repository'],
      summary: 'Get the merged pull request of the commit',
      successDescription: 'PullRequest',
    })
    .input(type({ owner: type('string'), repo: type('string'), sha: type('string') }))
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
      type({
        owner: type('string'),
        repo: type('string'),
        basehead: type('string'),
        'output?': type("'diff' | 'patch'"),
        'verification?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'files?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .input(type({ owner: type('string'), repo: type('string'), 'ref?': type('string') }))
    .output(type(ContentsResponseSchema).array()),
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
      type({
        owner: type('string'),
        repo: type('string'),
        'author?': IdentitySchema,
        'branch?': type('string').describe(
          'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
        ),
        'committer?': IdentitySchema,
        'dates?': CommitDateOptionsSchema,
        files: type(ChangeFileOperationSchema).array().describe('list of file operations'),
        'force_push?': type('boolean').describe(
          'force_push (optional) will do a force-push if the new branch already exists',
        ),
        'message?': type('string').describe(
          'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
        ),
        'new_branch?': type('string').describe(
          'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
        ),
        'signoff?': type('boolean').describe(
          'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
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
      type({
        owner: type('string'),
        repo: type('string'),
        filepath: type('string'),
        'ref?': type('string'),
        'includes?': type('string'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        filepath: type('string'),
        'ref?': type('string'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        filepath: type('string'),
        'author?': IdentitySchema,
        'branch?': type('string').describe(
          'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
        ),
        'committer?': IdentitySchema,
        content: type('string').describe('content must be base64 encoded'),
        'dates?': CommitDateOptionsSchema,
        'force_push?': type('boolean').describe(
          'force_push (optional) will do a force-push if the new branch already exists',
        ),
        'message?': type('string').describe(
          'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
        ),
        'new_branch?': type('string').describe(
          'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
        ),
        'signoff?': type('boolean').describe(
          'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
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
      type({
        owner: type('string'),
        repo: type('string'),
        filepath: type('string'),
        'author?': IdentitySchema,
        'branch?': type('string').describe(
          'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
        ),
        'committer?': IdentitySchema,
        content: type('string').describe('content must be base64 encoded'),
        'dates?': CommitDateOptionsSchema,
        'force_push?': type('boolean').describe(
          'force_push (optional) will do a force-push if the new branch already exists',
        ),
        'from_path?': type('string').describe(
          'from_path (optional) is the path of the original file which will be moved/renamed to the path in the URL',
        ),
        'message?': type('string').describe(
          'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
        ),
        'new_branch?': type('string').describe(
          'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
        ),
        'sha?': type('string').describe(
          'the blob ID (SHA) for the file that already exists to update, or leave it empty to create a new file',
        ),
        'signoff?': type('boolean').describe(
          'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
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
      type({
        owner: type('string'),
        repo: type('string'),
        filepath: type('string'),
        'author?': IdentitySchema,
        'branch?': type('string').describe(
          'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
        ),
        'committer?': IdentitySchema,
        'dates?': CommitDateOptionsSchema,
        'force_push?': type('boolean').describe(
          'force_push (optional) will do a force-push if the new branch already exists',
        ),
        'message?': type('string').describe(
          'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
        ),
        'new_branch?': type('string').describe(
          'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
        ),
        sha: type('string').describe('the blob ID (SHA) for the file to delete'),
        'signoff?': type('boolean').describe(
          'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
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
      type({
        owner: type('string'),
        repo: type('string'),
        'author?': IdentitySchema,
        'branch?': type('string').describe(
          'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
        ),
        'committer?': IdentitySchema,
        content: type('string'),
        'dates?': CommitDateOptionsSchema,
        'force_push?': type('boolean').describe(
          'force_push (optional) will do a force-push if the new branch already exists',
        ),
        'message?': type('string').describe(
          'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
        ),
        'new_branch?': type('string').describe(
          'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
        ),
        'signoff?': type('boolean').describe(
          'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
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
      type({
        owner: type('string'),
        repo: type('string'),
        filepath: type('string'),
        'ref?': type('string'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        'ref?': type('string'),
        body: type('string'),
      }),
    )
    .output(type(ContentsResponseSchema).array()),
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
      type({
        owner: type('string'),
        repo: type('string'),
        'ref?': type('string'),
        'files?': type('string[]').describe('Files is the list of file paths to retrieve'),
      }),
    )
    .output(type(ContentsResponseSchema).array()),
  getReposOwnerRepoForks: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/forks',
      tags: ['repository'],
      summary: "List a repository's forks",
      successDescription: 'RepositoryList',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(RepositorySchema).array()),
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
      type({
        owner: type('string'),
        repo: type('string'),
        'name?': type('string').describe('name of the forked repository'),
        'organization?': type('string').describe(
          'organization name, if forking into an organization',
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
    .input(type({ owner: type('string'), repo: type('string'), sha: type('string') }))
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
      type({
        owner: type('string'),
        repo: type('string'),
        sha: type('string'),
        'stat?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'verification?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'files?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        owner: type('string'),
        repo: type('string'),
        sha: type('string'),
        diffType: type("'diff' | 'patch'"),
      }),
    )
    .output(type('string')),
  getReposOwnerRepoGitNotesSha: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/git/notes/{sha}',
      tags: ['repository'],
      summary: 'Get a note corresponding to a single commit from a repository',
      successDescription: 'Note',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        sha: type('string'),
        'verification?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'files?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .input(type({ owner: type('string'), repo: type('string') }))
    .output(type(ReferenceSchema).array()),
  getReposOwnerRepoGitRefsRef: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/git/refs/{ref}',
      tags: ['repository'],
      summary: "Get specified ref or filtered repository's refs",
      successDescription: 'ReferenceList',
    })
    .input(type({ owner: type('string'), repo: type('string'), ref: type('string') }))
    .output(type(ReferenceSchema).array()),
  getReposOwnerRepoGitTagsSha: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/git/tags/{sha}',
      tags: ['repository'],
      summary: 'Gets the tag object of an annotated tag (not lightweight tags)',
      successDescription: 'AnnotatedTag',
    })
    .input(type({ owner: type('string'), repo: type('string'), sha: type('string') }))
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
      type({
        owner: type('string'),
        repo: type('string'),
        sha: type('string'),
        'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        owner: type('string'),
        repo: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(HookSchema).array()),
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
      type({
        owner: type('string'),
        repo: type('string'),
        'active?': type('boolean').describe('Whether the webhook should be active upon creation'),
        'authorization_header?': type('string').describe(
          'Authorization header to include in webhook requests',
        ),
        'branch_filter?': type('string').describe(
          'Branch filter pattern to determine which branches trigger the webhook',
        ),
        config: CreateHookOptionConfigSchema,
        'events?': type('string[]').describe('List of events that will trigger this webhook'),
        'name?': type('string').describe('Optional human-readable name for the webhook'),
        type: type(
          "'dingtalk' | 'discord' | 'gitea' | 'gogs' | 'msteams' | 'slack' | 'telegram' | 'feishu' | 'wechatwork' | 'packagist'",
        ).describe('The type of the webhook to create'),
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
    .input(type({ owner: type('string'), repo: type('string') }))
    .output(type(GitHookSchema).array()),
  getReposOwnerRepoHooksGitId: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/hooks/git/{id}',
      tags: ['repository'],
      summary: 'Get a Git hook',
      successDescription: 'GitHook',
    })
    .input(type({ owner: type('string'), repo: type('string'), id: type('string') }))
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
    .input(type({ owner: type('string'), repo: type('string'), id: type('string') })),
  patchReposOwnerRepoHooksGitId: oc
    .route({
      method: 'PATCH',
      path: '/repos/{owner}/{repo}/hooks/git/{id}',
      tags: ['repository'],
      summary: 'Edit a Git hook in a repository',
      successDescription: 'GitHook',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string'),
        'content?': type('string').describe('Content is the new script content for the hook'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'active?': type('boolean').describe('Whether the webhook is active and will be triggered'),
        'authorization_header?': type('string').describe(
          'Authorization header to include in webhook requests, omitted keeps the current value unless the url changes',
        ),
        'branch_filter?': type('string').describe(
          'Branch filter pattern to determine which branches trigger the webhook, omitted keeps the current value',
        ),
        'config?': type({ '[string]': 'string' }).describe(
          'Configuration settings for the webhook',
        ),
        'events?': type('string[]').describe(
          'List of events that trigger this webhook, omitted or empty keeps the current events',
        ),
        'name?': type('string').describe('Optional human-readable name'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(HookDeliverySchema).array()),
  getReposOwnerRepoHooksIdDeliveriesUuid: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/hooks/{id}/deliveries/{uuid}',
      tags: ['repository'],
      summary: 'Get a delivery of a hook in a repository',
      successDescription: 'HookDelivery',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        uuid: type('string'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'ref?': type('string'),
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
    .input(type({ owner: type('string'), repo: type('string') }))
    .output(IssueConfigSchema),
  getReposOwnerRepoIssueConfigValidate: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/issue_config/validate',
      tags: ['repository'],
      summary: 'Returns the validation information for a issue config',
      successDescription: 'RepoIssueConfigValidation',
    })
    .input(type({ owner: type('string'), repo: type('string') }))
    .output(IssueConfigValidationSchema),
  getReposOwnerRepoIssueTemplates: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/issue_templates',
      tags: ['repository'],
      summary: 'Get available issue templates for a repository',
      successDescription: 'IssueTemplates',
    })
    .input(type({ owner: type('string'), repo: type('string') }))
    .output(type(IssueTemplateSchema).array()),
  getReposOwnerRepoIssues: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/issues',
      tags: ['issue'],
      summary: "List a repository's issues",
      successDescription: 'IssueList',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        'state?': type("'closed' | 'open' | 'all'"),
        'labels?': type('string'),
        'q?': type('string'),
        'type?': type("'issues' | 'pulls'"),
        'milestones?': type('string'),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'created_by?': type('string'),
        'assigned_by?': type('string'),
        'mentioned_by?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(IssueSchema).array()),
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
      type({
        owner: type('string'),
        repo: type('string'),
        'assignee?': type('string').describe('deprecated'),
        'assignees?': type('string[]'),
        'body?': type('string'),
        'closed?': type('boolean'),
        'due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'labels?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('list of label ids'),
        'milestone?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('milestone id'),
        'projects?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('list of project ids'),
        'ref?': type('string'),
        title: type('string'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(CommentSchema).array()),
  getReposOwnerRepoIssuesCommentsId: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/issues/comments/{id}',
      tags: ['issue'],
      summary: 'Get a comment',
      successDescription: 'Comment',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        body: type('string').describe('Body is the updated comment text content'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type(AttachmentSchema).array()),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': type('string'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        attachment_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        attachment_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        attachment_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': type('string').describe('Name is the new filename for the attachment'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type(ReactionSchema).array()),
  postReposOwnerRepoIssuesCommentsIdReactions: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/issues/comments/{id}/reactions',
      tags: ['issue'],
      summary: 'Add a reaction to a comment of an issue',
      successDescription: 'Reaction',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'content?': type('string').describe('The reaction content (e.g., emoji or reaction type)'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'content?': type('string').describe('The reaction content (e.g., emoji or reaction type)'),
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
    .input(type({ owner: type('string'), repo: type('string') }))
    .output(type(IssueSchema).array()),
  getReposOwnerRepoIssuesIndex: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/issues/{index}',
      tags: ['issue'],
      summary: 'Get an issue',
      successDescription: 'Issue',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'assignee?': type('string').describe('deprecated'),
        'assignees?': type('string[]'),
        'body?': type('string'),
        'content_version?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The current version of the issue content to detect conflicts during editing'),
        'due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Deadline is the updated due date for the issue, use null or empty string to remove the deadline',
        ),
        'milestone?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'projects?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('list of project ids to set (replaces existing projects)'),
        'ref?': type('string'),
        'state?': type('string'),
        'title?': type('string'),
        'unset_due_date?': type('boolean'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type(AttachmentSchema).array()),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': type('string'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        attachment_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        attachment_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        attachment_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': type('string').describe('Name is the new filename for the attachment'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'assignees?': type('string[]'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'assignees?': type('string[]'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        assignee: type('string'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(IssueSchema).array()),
  postReposOwnerRepoIssuesIndexBlocks: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/issues/{index}/blocks',
      tags: ['issue'],
      summary: 'Block the issue given in the body by the issue in path',
      successStatus: 201,
      successDescription: 'Issue',
    })
    .input(type({ owner: type('string'), repo: type('string'), index: type('string') }))
    .output(IssueSchema),
  deleteReposOwnerRepoIssuesIndexBlocks: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/issues/{index}/blocks',
      tags: ['issue'],
      summary: 'Unblock the issue given in the body by the issue in path',
      successDescription: 'Issue',
    })
    .input(type({ owner: type('string'), repo: type('string'), index: type('string') }))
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(CommentSchema).array()),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        body: type('string').describe('Body is the comment text content'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        body: type('string').describe('Body is the updated comment text content'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Deadline is the updated due date for the issue or pull request, use null or empty string to remove the deadline',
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(IssueSchema).array()),
  postReposOwnerRepoIssuesIndexDependencies: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/issues/{index}/dependencies',
      tags: ['issue'],
      summary: 'Make the issue in the url depend on the issue in the form.',
      successStatus: 201,
      successDescription: 'Issue',
    })
    .input(type({ owner: type('string'), repo: type('string'), index: type('string') }))
    .output(IssueSchema),
  deleteReposOwnerRepoIssuesIndexDependencies: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/issues/{index}/dependencies',
      tags: ['issue'],
      summary: 'Remove an issue dependency',
      successDescription: 'Issue',
    })
    .input(type({ owner: type('string'), repo: type('string'), index: type('string') }))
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type(LabelSchema).array()),
  postReposOwnerRepoIssuesIndexLabels: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/issues/{index}/labels',
      tags: ['issue'],
      summary: 'Add a label to an issue',
      successDescription: 'LabelList',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'labels?': type('unknown[]').describe(
          'Labels can be a list of integers representing label IDs\nor a list of strings representing label names.\nIf a repository label and an organization label share a name,\nthe repository label is used.',
        ),
      }),
    )
    .output(type(LabelSchema).array()),
  putReposOwnerRepoIssuesIndexLabels: oc
    .route({
      method: 'PUT',
      path: '/repos/{owner}/{repo}/issues/{index}/labels',
      tags: ['issue'],
      summary: "Replace an issue's labels",
      successDescription: 'LabelList',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'labels?': type('unknown[]').describe(
          'Labels can be a list of integers representing label IDs\nor a list of strings representing label names.\nIf a repository label and an organization label share a name,\nthe repository label is used.',
        ),
      }),
    )
    .output(type(LabelSchema).array()),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'lock_reason?': type('string'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        position: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ReactionSchema).array()),
  postReposOwnerRepoIssuesIndexReactions: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/issues/{index}/reactions',
      tags: ['issue'],
      summary: 'Add a reaction to an issue',
      successDescription: 'Reaction',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'content?': type('string').describe('The reaction content (e.g., emoji or reaction type)'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'content?': type('string').describe('The reaction content (e.g., emoji or reaction type)'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UserSchema).array()),
  getReposOwnerRepoIssuesIndexSubscriptionsCheck: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/issues/{index}/subscriptions/check',
      tags: ['issue'],
      summary: 'Check if user is subscribed to an issue',
      successDescription: 'WatchInfo',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        user: type('string'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        user: type('string'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(TimelineCommentSchema).array()),
  getReposOwnerRepoIssuesIndexTimes: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/issues/{index}/times',
      tags: ['issue'],
      summary: "List an issue's tracked times",
      successDescription: 'TrackedTimeList',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'user?': type('string'),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(TrackedTimeSchema).array()),
  postReposOwnerRepoIssuesIndexTimes: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/issues/{index}/times',
      tags: ['issue'],
      summary: 'Add tracked time to a issue',
      successDescription: 'TrackedTime',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'created?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        time: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('time in seconds'),
        'user_name?': type('string').describe(
          'username of the user who spent the time working on the issue (optional)',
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        'key_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'fingerprint?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(DeployKeySchema).array()),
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
      type({
        owner: type('string'),
        repo: type('string'),
        key: type('string').describe('An armored SSH key to add'),
        'read_only?': type('boolean').describe(
          'Describe if the key has only read access or read/write',
        ),
        title: type('string').describe('Title of the key to add'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        'read_only?': type('boolean').describe(
          'Describe if the token has only read access or read/write',
        ),
        title: type('string').describe('Title of the token to add'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(LabelSchema).array()),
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
      type({
        owner: type('string'),
        repo: type('string'),
        color: type('string'),
        'description?': type('string').describe(
          "Description provides additional context about the label's purpose",
        ),
        'exclusive?': type('boolean'),
        'is_archived?': type('boolean'),
        name: type('string').describe('Name is the display name for the new label'),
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
    .input(type({ owner: type('string'), repo: type('string'), id: type('string') }))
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
    .input(type({ owner: type('string'), repo: type('string'), id: type('string') })),
  patchReposOwnerRepoLabelsId: oc
    .route({
      method: 'PATCH',
      path: '/repos/{owner}/{repo}/labels/{id}',
      tags: ['issue'],
      summary: 'Update a label',
      successDescription: 'Label',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string'),
        'color?': type('string'),
        'description?': type('string').describe(
          "Description provides additional context about the label's purpose",
        ),
        'exclusive?': type('boolean'),
        'is_archived?': type('boolean'),
        'name?': type('string').describe('Name is the new display name for the label'),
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
    .input(type({ owner: type('string'), repo: type('string') }))
    .output(
      type({
        '[string]': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
  getReposOwnerRepoLicenses: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/licenses',
      tags: ['repository'],
      summary: 'Get repo licenses',
      successDescription: 'LicensesList',
    })
    .input(type({ owner: type('string'), repo: type('string') }))
    .output(type('string[]')),
  getReposOwnerRepoMediaFilepath: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/media/{filepath}',
      tags: ['repository'],
      summary: "Get a file or it's LFS object from a repository",
      successDescription: 'Returns raw file content.',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        filepath: type('string'),
        'ref?': type('string'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        branch: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(MergeQueueEntrySchema).array()),
  deleteReposOwnerRepoMergeQueueBranch: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/merge-queue/{branch}',
      tags: ['repository'],
      summary: 'Remove all pull requests from the merge queue of a branch',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(type({ owner: type('string'), repo: type('string'), branch: type('string') })),
  postReposOwnerRepoMergeUpstream: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/merge-upstream',
      tags: ['repository'],
      summary: 'Merge a branch from upstream',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        'branch?': type('string'),
        'ff_only?': type('boolean'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        'state?': type('string'),
        'name?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(MilestoneSchema).array()),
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
      type({
        owner: type('string'),
        repo: type('string'),
        'description?': type('string').describe('Description provides details about the milestone'),
        'due_on?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Deadline is the due date for the milestone'),
        'state?': StateTypeSchema.describe('State indicates the initial state of the milestone'),
        'title?': type('string').describe('Title is the title of the new milestone'),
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
    .input(type({ owner: type('string'), repo: type('string'), id: type('string') }))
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
    .input(type({ owner: type('string'), repo: type('string'), id: type('string') })),
  patchReposOwnerRepoMilestonesId: oc
    .route({
      method: 'PATCH',
      path: '/repos/{owner}/{repo}/milestones/{id}',
      tags: ['issue'],
      summary: 'Update a milestone',
      successDescription: 'Milestone',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string'),
        'description?': type('string').describe(
          'Description provides updated details about the milestone',
        ),
        'due_on?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Deadline is the due date for the milestone, use null or empty string to remove the deadline',
        ),
        'state?': StateTypeSchema.describe('State indicates the updated state of the milestone'),
        'title?': type('string').describe('Title is the updated title of the milestone'),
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
    .input(type({ owner: type('string'), repo: type('string') })),
  getReposOwnerRepoNewPinAllowed: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/new_pin_allowed',
      tags: ['repository'],
      summary: 'Returns if new Issue Pins are allowed',
      successDescription: 'RepoNewIssuePinsAllowed',
    })
    .input(type({ owner: type('string'), repo: type('string') }))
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
      type({
        owner: type('string'),
        repo: type('string'),
        'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'status-types?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'subject-type?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'issue' | 'pull' | 'commit' | 'repository'").array(),
        ),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(NotificationThreadSchema).array()),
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
      type({
        owner: type('string'),
        repo: type('string'),
        'all?': type('string'),
        'status-types?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'to-status?': type('string'),
        'last_read_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(NotificationThreadSchema).array()),
  getReposOwnerRepoProjects: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/projects',
      tags: ['repository'],
      summary: "List a repository's projects",
      successDescription: 'ProjectList',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        'state?': type("'open' | 'closed' | 'all'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ProjectSchema).array()),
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
      type({
        owner: type('string'),
        repo: type('string'),
        'card_type?': type('string').describe('Card type: "text_only" or "images_and_text"'),
        'description?': type('string'),
        'template_type?': type('string').describe(
          'Template type: "none", "basic_kanban" or "bug_triage"',
        ),
        title: type('string'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'card_type?': type('string').describe('Card type: "text_only" or "images_and_text"'),
        'description?': type('string'),
        'state?': StateTypeSchema,
        'title?': type('string'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ProjectColumnSchema).array()),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'color?': type('string').describe('Column color in 6-digit hex format, e.g. #FF0000'),
        title: type('string'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_ids: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Every column ID of the project, in the desired left-to-right order'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'color?': type('string').describe('Column color in 6-digit hex format, e.g. #FF0000'),
        'sorting?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Position of the column within the project, between -128 and 127'),
        'title?': type('string'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(IssueSchema).array()),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        issue_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        issue_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        issue_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Target column to move the issue into'),
        'sorting?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Position within the column, ascending. Omit to append. Negative values sort above\nthe rest, equal values are ordered newest first.',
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ProjectWorkflowSchema).array()),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'actions?': ProjectWorkflowActionsSchema,
        'enabled?': type('boolean').describe('defaults to true'),
        event: type('string'),
        'filters?': ProjectWorkflowFiltersSchema,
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        workflow_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        workflow_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        workflow_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'actions?': ProjectWorkflowActionsSchema,
        'enabled?': type('boolean'),
        'filters?': ProjectWorkflowFiltersSchema,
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
      type({
        owner: type('string'),
        repo: type('string'),
        'base_branch?': type('string'),
        'state?': type("'open' | 'closed' | 'all'"),
        'sort?': type(
          "'oldest' | 'recentupdate' | 'recentclose' | 'leastupdate' | 'mostcomment' | 'leastcomment' | 'priority'",
        ),
        'milestone?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'labels?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).array(),
        ),
        'poster?': type('string'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    )
    .output(type(PullRequestSchema).array()),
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
      type({
        owner: type('string'),
        repo: type('string'),
        'allow_maintainer_edit?': type('boolean').describe(
          'Whether maintainers can edit the pull request',
        ),
        'assignee?': type('string').describe('The primary assignee username'),
        'assignees?': type('string[]').describe('The list of assignee usernames'),
        'base?': type('string').describe('The base branch for the pull request'),
        'body?': type('string').describe('The description body of the pull request'),
        'due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'head?': type('string').describe(
          "The head branch for the pull request, it could be a branch name on the base repository or\na form like `<username>:<branch>` which refers to the user's fork repository's branch.",
        ),
        'labels?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('The list of label IDs to assign to the pull request'),
        'milestone?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The milestone ID to assign to the pull request'),
        'reviewers?': type('string[]').describe('The list of reviewer usernames'),
        'team_reviewers?': type('string[]').describe('The list of team reviewer names'),
        'title?': type('string').describe('The title of the pull request'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
    .input(type({ owner: type('string'), repo: type('string') }))
    .output(type(PullRequestSchema).array()),
  getReposOwnerRepoPullsBaseHead: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/pulls/{base}/{head}',
      tags: ['repository'],
      summary: 'Get a pull request by base and head',
      successDescription: 'PullRequest',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        base: type('string'),
        head: type('string'),
      }),
    )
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'allow_maintainer_edit?': type('boolean').describe('Whether to allow maintainer edits'),
        'assignee?': type('string').describe('The new primary assignee username'),
        'assignees?': type('string[]').describe('The new list of assignee usernames'),
        'base?': type('string').describe('The new base branch for the pull request'),
        'body?': type('string').describe('The new description body for the pull request'),
        'content_version?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The current version of the pull request content to detect conflicts during editing',
          ),
        'due_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Deadline is the updated due date for the pull request, use null or empty string to remove the deadline',
        ),
        'labels?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('The new list of label IDs for the pull request'),
        'milestone?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The new milestone ID for the pull request'),
        'state?': type('string').describe('The new state for the pull request'),
        'title?': type('string').describe('The new title for the pull request'),
        'unset_due_date?': type('boolean').describe('Whether to remove the current deadline'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        diffType: type("'diff' | 'patch'"),
        'binary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type('string')),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'body?': type('string'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'verification?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'files?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(CommitSchema).array()),
  getReposOwnerRepoPullsIndexFiles: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/pulls/{index}/files',
      tags: ['repository'],
      summary: 'Get changed files for a pull request',
      successDescription: 'ChangedFileList',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'skip-to?': type('string'),
        'whitespace?': type("'ignore-all' | 'ignore-change' | 'ignore-eol' | 'show-all'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ChangedFileSchema).array()),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'delete_branch_after_merge?': type('boolean'),
        do: type(
          "'merge' | 'rebase' | 'rebase-merge' | 'squash' | 'fast-forward-only' | 'manually-merged'",
        ),
        'force_merge?': type('boolean'),
        'head_commit_id?': type('string'),
        'merge_commit_id?': type('string'),
        'merge_message_field?': type('string'),
        'merge_title_field?': type('string'),
        'merge_when_checks_succeed?': type('boolean').describe(
          'Merge once branch protection requirements like required status checks and approvals are met. Other checks are not awaited.',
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'head_commit_id?': type('string').describe(
          'Only add the pull request if its head is still this commit',
        ),
        'jump?': type('boolean').describe(
          'Put the pull request at the front of the queue, even if already queued, requires repository admin',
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'reviewers?': type('string[]'),
        'team_reviewers?': type('string[]'),
      }),
    )
    .output(type(PullReviewSchema).array()),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'reviewers?': type('string[]'),
        'team_reviewers?': type('string[]'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(PullReviewSchema).array()),
  postReposOwnerRepoPullsIndexReviews: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/pulls/{index}/reviews',
      tags: ['repository'],
      summary: 'Create a review to a pull request',
      successDescription: 'PullReview',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'body?': type('string'),
        'comments?': type(CreatePullReviewCommentSchema).array(),
        'commit_id?': type('string'),
        'event?': ReviewStateTypeSchema,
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'body?': type('string'),
        'event?': ReviewStateTypeSchema,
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        body: type('string'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type(PullReviewCommentSchema).array()),
  postReposOwnerRepoPullsIndexReviewsIdDismissals: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/pulls/{index}/reviews/{id}/dismissals',
      tags: ['repository'],
      summary: 'Dismiss a review for a pull request',
      successDescription: 'PullReview',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'message?': type('string'),
        'priors?': type('boolean'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        index: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'style?': type("'merge' | 'rebase'"),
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
      type({
        owner: type('string'),
        repo: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(PushMirrorSchema).array()),
  postReposOwnerRepoPushMirrors: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/push_mirrors',
      tags: ['repository'],
      summary: 'add a push mirror to the repository',
      successDescription: 'PushMirror',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        'interval?': type('string').describe('The sync interval for automatic updates'),
        'remote_address?': type('string').describe('The remote repository URL to push to'),
        'remote_password?': type('string').describe(
          'The password for authentication with the remote repository',
        ),
        'remote_username?': type('string').describe(
          'The username for authentication with the remote repository',
        ),
        'sync_on_commit?': type('boolean').describe('Whether to sync on every commit'),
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
    .input(type({ owner: type('string'), repo: type('string') })),
  getReposOwnerRepoPushMirrorsName: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/push_mirrors/{name}',
      tags: ['repository'],
      summary: 'Get push mirror of the repository by remoteName',
      successDescription: 'PushMirror',
    })
    .input(type({ owner: type('string'), repo: type('string'), name: type('string') }))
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
    .input(type({ owner: type('string'), repo: type('string'), name: type('string') })),
  getReposOwnerRepoRawFilepath: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/raw/{filepath}',
      tags: ['repository'],
      summary: 'Get a file from a repository',
      successDescription: 'Returns raw file content.',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        filepath: type('string'),
        'ref?': type('string'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        'draft?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pre-release?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tag_filter?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ReleaseSchema).array()),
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
      type({
        owner: type('string'),
        repo: type('string'),
        'body?': type('string').describe('The release notes or description'),
        'draft?': type('boolean').describe('Whether to create the release as a draft'),
        'make_latest?': MakeLatestSchema.describe(
          '"true" sets the release as the latest, "false" keeps the current latest, "legacy" returns to the newest stable release by date. If omitted, a newly published release becomes the latest only if it is the newest by date',
        ),
        'name?': type('string').describe('The display title of the release'),
        'prerelease?': type('boolean').describe('Whether to mark the release as a prerelease'),
        'tag_message?': type('string').describe('The message for the git tag'),
        tag_name: type('string'),
        'target_commitish?': type('string').describe('The target commitish for the release'),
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
    .input(type({ owner: type('string'), repo: type('string') }))
    .output(ReleaseSchema),
  getReposOwnerRepoReleasesTagsTag: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/releases/tags/{tag}',
      tags: ['repository'],
      summary: 'Get a release by tag name',
      successDescription: 'Release',
    })
    .input(type({ owner: type('string'), repo: type('string'), tag: type('string') }))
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
    .input(type({ owner: type('string'), repo: type('string'), tag: type('string') })),
  getReposOwnerRepoReleasesId: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/releases/{id}',
      tags: ['repository'],
      summary: 'Get a release',
      successDescription: 'Release',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'body?': type('string').describe('The new release notes or description'),
        'draft?': type('boolean').describe('Whether to change the draft status'),
        'make_latest?': MakeLatestSchema.describe(
          '"true" sets the release as the latest, "false" keeps the current latest, "legacy" returns to the newest stable release by date. If omitted, a newly published release becomes the latest only if it is the newest by date',
        ),
        'name?': type('string').describe('The new display title of the release'),
        'prerelease?': type('boolean').describe('Whether to change the prerelease status'),
        'tag_name?': type('string').describe('The new name of the git tag'),
        'target_commitish?': type('string').describe('The new target commitish for the release'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type(AttachmentSchema).array()),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': type('string'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        attachment_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        attachment_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        attachment_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'name?': type('string').describe('Name is the new filename for the attachment'),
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
    .input(type({ owner: type('string'), repo: type('string') }))
    .output(type(UserSchema).array()),
  getReposOwnerRepoSigningKeyGpg: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/signing-key.gpg',
      tags: ['repository'],
      summary: 'Get signing-key.gpg for given repository',
      successDescription: 'GPG armored public key',
    })
    .input(type({ owner: type('string'), repo: type('string') })),
  getReposOwnerRepoSigningKeyPub: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/signing-key.pub',
      tags: ['repository'],
      summary: 'Get signing-key.pub for given repository',
      successDescription: 'ssh public key',
    })
    .input(type({ owner: type('string'), repo: type('string') })),
  getReposOwnerRepoStargazers: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/stargazers',
      tags: ['repository'],
      summary: "List a repo's stargazers",
      successDescription: 'UserList',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UserSchema).array()),
  getReposOwnerRepoStatusesSha: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/statuses/{sha}',
      tags: ['repository'],
      summary: "Get a commit's statuses",
      successDescription: 'CommitStatusList',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        sha: type('string'),
        'sort?': type("'oldest' | 'recentupdate' | 'leastupdate' | 'leastindex' | 'highestindex'"),
        'state?': type("'pending' | 'success' | 'error' | 'failure' | 'warning'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(CommitStatusSchema).array()),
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
      type({
        owner: type('string'),
        repo: type('string'),
        sha: type('string'),
        'context?': type('string').describe(
          'Context is the unique context identifier for the status',
        ),
        'description?': type('string').describe(
          'Description provides a brief description of the status',
        ),
        'state?': CommitStatusStateSchema.describe(
          'State represents the status state to set (pending, running, success, error, failure, warning, skipped)',
        ),
        'target_url?': type('string.url').describe(
          'TargetURL is the URL to link to for more details',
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
      type({
        owner: type('string'),
        repo: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UserSchema).array()),
  getReposOwnerRepoSubscription: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/subscription',
      tags: ['repository'],
      summary: 'Check if the current user is watching a repo',
      successDescription: 'WatchInfo',
    })
    .input(type({ owner: type('string'), repo: type('string') }))
    .output(WatchInfoSchema),
  putReposOwnerRepoSubscription: oc
    .route({
      method: 'PUT',
      path: '/repos/{owner}/{repo}/subscription',
      tags: ['repository'],
      summary: 'Watch a repo',
      successDescription: 'WatchInfo',
    })
    .input(type({ owner: type('string'), repo: type('string') }))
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
    .input(type({ owner: type('string'), repo: type('string') })),
  getReposOwnerRepoTagProtections: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/tag_protections',
      tags: ['repository'],
      summary: 'List tag protections for a repository',
      successDescription: 'TagProtectionList',
    })
    .input(type({ owner: type('string'), repo: type('string') }))
    .output(type(TagProtectionSchema).array()),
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
      type({
        owner: type('string'),
        repo: type('string'),
        'name_pattern?': type('string').describe('The pattern to match tag names for protection'),
        'whitelist_teams?': type('string[]').describe(
          'List of team names allowed to create/delete protected tags',
        ),
        'whitelist_usernames?': type('string[]').describe(
          'List of usernames allowed to create/delete protected tags',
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        owner: type('string'),
        repo: type('string'),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name_pattern?': type('string').describe('The pattern to match tag names for protection'),
        'whitelist_teams?': type('string[]').describe(
          'List of team names allowed to create/delete protected tags',
        ),
        'whitelist_usernames?': type('string[]').describe(
          'List of usernames allowed to create/delete protected tags',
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
      type({
        owner: type('string'),
        repo: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(TagSchema).array()),
  postReposOwnerRepoTags: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/tags',
      tags: ['repository'],
      summary: 'Create a new git tag in a repository',
      successDescription: 'Tag',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        'message?': type('string').describe('The message to associate with the tag'),
        tag_name: type('string').describe('The name of the tag to create'),
        'target?': type('string').describe('The target commit SHA or branch name for the tag'),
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
    .input(type({ owner: type('string'), repo: type('string'), tag: type('string') }))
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
    .input(type({ owner: type('string'), repo: type('string'), tag: type('string') })),
  getReposOwnerRepoTeams: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/teams',
      tags: ['repository'],
      summary: "List a repository's teams",
      successDescription: 'TeamList',
    })
    .input(type({ owner: type('string'), repo: type('string') }))
    .output(type(TeamSchema).array()),
  getReposOwnerRepoTeamsTeam: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/teams/{team}',
      tags: ['repository'],
      summary: 'Check if a team is assigned to a repository',
      successDescription: 'Team',
    })
    .input(type({ owner: type('string'), repo: type('string'), team: type('string') }))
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
    .input(type({ owner: type('string'), repo: type('string'), team: type('string') })),
  deleteReposOwnerRepoTeamsTeam: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/teams/{team}',
      tags: ['repository'],
      summary: 'Delete a team from a repository',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(type({ owner: type('string'), repo: type('string'), team: type('string') })),
  getReposOwnerRepoTimes: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/times',
      tags: ['repository'],
      summary: "List a repo's tracked times",
      successDescription: 'TrackedTimeList',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        'user?': type('string'),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(TrackedTimeSchema).array()),
  getReposOwnerRepoTimesUser: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/times/{user}',
      tags: ['repository'],
      summary: "List a user's tracked times in a repo",
      deprecated: true,
      successDescription: 'TrackedTimeList',
    })
    .input(type({ owner: type('string'), repo: type('string'), user: type('string') }))
    .output(type(TrackedTimeSchema).array()),
  getReposOwnerRepoTopics: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/topics',
      tags: ['repository'],
      summary: 'Get list of topics that a repository has',
      successDescription: 'TopicNames',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        owner: type('string'),
        repo: type('string'),
        'topics?': type('string[]').describe('list of topic names'),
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
    .input(type({ owner: type('string'), repo: type('string'), topic: type('string') })),
  deleteReposOwnerRepoTopicsTopic: oc
    .route({
      method: 'DELETE',
      path: '/repos/{owner}/{repo}/topics/{topic}',
      tags: ['repository'],
      summary: 'Delete a topic from a repository',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(type({ owner: type('string'), repo: type('string'), topic: type('string') })),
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
      type({
        owner: type('string'),
        repo: type('string'),
        new_owner: type('string'),
        'team_ids?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe(
            'ID of the team or teams to add to the repository. Teams can only be added to organization-owned repositories.',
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
    .input(type({ owner: type('string'), repo: type('string') }))
    .output(RepositorySchema),
  postReposOwnerRepoTransferReject: oc
    .route({
      method: 'POST',
      path: '/repos/{owner}/{repo}/transfer/reject',
      tags: ['repository'],
      summary: 'Reject a repo transfer',
      successDescription: 'Repository',
    })
    .input(type({ owner: type('string'), repo: type('string') }))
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
      type({
        owner: type('string'),
        repo: type('string'),
        'content_base64?': type('string').describe('content must be base64 encoded'),
        'message?': type('string').describe('optional commit message summarizing the change'),
        'title?': type('string').describe('page title. leave empty to keep unchanged'),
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
    .input(type({ owner: type('string'), repo: type('string'), pageName: type('string') }))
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
    .input(type({ owner: type('string'), repo: type('string'), pageName: type('string') })),
  patchReposOwnerRepoWikiPagePageName: oc
    .route({
      method: 'PATCH',
      path: '/repos/{owner}/{repo}/wiki/page/{pageName}',
      tags: ['repository'],
      summary: 'Edit a wiki page',
      successDescription: 'WikiPage',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        pageName: type('string'),
        'content_base64?': type('string').describe('content must be base64 encoded'),
        'message?': type('string').describe('optional commit message summarizing the change'),
        'title?': type('string').describe('page title. leave empty to keep unchanged'),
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
      type({
        owner: type('string'),
        repo: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(WikiPageMetaDataSchema).array()),
  getReposOwnerRepoWikiRevisionsPageName: oc
    .route({
      method: 'GET',
      path: '/repos/{owner}/{repo}/wiki/revisions/{pageName}',
      tags: ['repository'],
      summary: 'Get revisions of a wiki page',
      successDescription: 'WikiCommitList',
    })
    .input(
      type({
        owner: type('string'),
        repo: type('string'),
        pageName: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        template_owner: type('string'),
        template_repo: type('string'),
        'avatar?': type('boolean').describe('include avatar of the template repo'),
        'default_branch?': type('string').describe('Default branch of the new repository'),
        'description?': type('string').describe('Description of the repository to create'),
        'git_content?': type('boolean').describe(
          'include git content of default branch in template repo',
        ),
        'git_hooks?': type('boolean').describe('include git hooks in template repo'),
        'labels?': type('boolean').describe('include labels in template repo'),
        name: type('string'),
        owner: type('string').describe(
          "the organization's name or individual user's name who will own the new repository",
        ),
        'private?': type('boolean').describe('Whether the repository is private'),
        'protected_branch?': type('boolean').describe(
          'include protected branches in template repo',
        ),
        'topics?': type('boolean').describe('include topics in template repo'),
        'webhooks?': type('boolean').describe('include webhooks in template repo'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        q: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'can_create_org_repo?': type('boolean').describe(
          'Whether the team can create repositories in the organization',
        ),
        'description?': type('string').describe('The description of the team'),
        'includes_all_repositories?': type('boolean').describe(
          'Whether the team has access to all repositories in the organization',
        ),
        name: type('string'),
        'permission?': RepoWritePermissionSchema.describe(
          'All units have this permission (read/write/admin)',
        ),
        'units?': type('string[]').describe(
          'Deprecated: This variable should be replaced by UnitsMap and will be dropped in later versions.',
        ),
        'units_map?': type({ '[string]': 'string' }),
        'visibility?': TeamVisibilitySchema.describe(
          'Team visibility within the organization. When omitted, visibility is\nleft unchanged.',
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ActivitySchema).array()),
  getTeamsIdMembers: oc
    .route({
      method: 'GET',
      path: '/teams/{id}/members',
      tags: ['organization'],
      summary: "List a team's members",
      successDescription: 'UserList',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UserSchema).array()),
  getTeamsIdMembersUsername: oc
    .route({
      method: 'GET',
      path: '/teams/{id}/members/{username}',
      tags: ['organization'],
      summary: 'List a particular member of team',
      successDescription: 'User',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        username: type('string'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        username: type('string'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        username: type('string'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(RepositorySchema).array()),
  getTeamsIdReposOrgRepo: oc
    .route({
      method: 'GET',
      path: '/teams/{id}/repos/{org}/{repo}',
      tags: ['organization'],
      summary: 'List a particular repo of team',
      successDescription: 'Repository',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        org: type('string'),
        repo: type('string'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        org: type('string'),
        repo: type('string'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        org: type('string'),
        repo: type('string'),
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
      type({
        q: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        'status?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type('string'),
        'order?': type('string'),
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
      type({
        'disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .input(type({ runner_id: type('string') }))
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
    .input(type({ runner_id: type('string') })),
  patchUserActionsRunnersRunnerId: oc
    .route({
      method: 'PATCH',
      path: '/user/actions/runners/{runner_id}',
      tags: ['user'],
      summary: 'Update a user-level runner',
      successDescription: 'Runner',
    })
    .input(type({ runner_id: type('string'), disabled: type('boolean') }))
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
      type({
        'event?': type('string'),
        'branch?': type('string'),
        'status?': type('string'),
        'actor?': type('string'),
        'head_sha?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        secretname: type('string'),
        data: type('string').describe('Data of the secret to update'),
        'description?': type('string').describe('Description of the secret to update'),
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
    .input(type({ secretname: type('string') })),
  getUserActionsVariables: oc
    .route({
      method: 'GET',
      path: '/user/actions/variables',
      tags: ['user'],
      summary: 'Get the user-level list of variables which is created by current doer',
      successDescription: 'VariableList',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ActionVariableSchema).array()),
  getUserActionsVariablesVariablename: oc
    .route({
      method: 'GET',
      path: '/user/actions/variables/{variablename}',
      tags: ['user'],
      summary: 'Get a user-level variable which is created by current doer',
      successDescription: 'ActionVariable',
    })
    .input(type({ variablename: type('string') }))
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
      type({
        variablename: type('string'),
        'description?': type('string').describe('Description of the variable to create'),
        value: type('string').describe('Value of the variable to create'),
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
      type({
        variablename: type('string'),
        'description?': type('string').describe('Description of the variable to update'),
        'name?': type('string').describe(
          "New name for the variable. If the field is empty, the variable name won't be updated.",
        ),
        value: type('string').describe('Value of the variable to update'),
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
    .input(type({ variablename: type('string') })),
  getUserApplicationsOauth2: oc
    .route({
      method: 'GET',
      path: '/user/applications/oauth2',
      tags: ['user'],
      summary: "List the authenticated user's oauth2 applications",
      successDescription: 'OAuth2ApplicationList represents a list of OAuth2 applications.',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(OAuth2ApplicationSchema).array()),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'confidential_client?': type('boolean').describe('Whether the client is confidential'),
        'name?': type('string').describe('The name of the OAuth2 application'),
        'redirect_uris?': type('string[]').describe('The list of allowed redirect URIs'),
        'skip_secondary_authorization?': type('boolean').describe(
          'Whether to skip secondary authorization',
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UserSchema).array()),
  getUserBlocksUsername: oc
    .route({
      method: 'GET',
      path: '/user/blocks/{username}',
      tags: ['user'],
      summary: 'Check if a user is blocked by the authenticated user',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(type({ username: type('string') })),
  putUserBlocksUsername: oc
    .route({
      method: 'PUT',
      path: '/user/blocks/{username}',
      tags: ['user'],
      summary: 'Block a user',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(type({ username: type('string'), 'note?': type('string') })),
  deleteUserBlocksUsername: oc
    .route({
      method: 'DELETE',
      path: '/user/blocks/{username}',
      tags: ['user'],
      summary: 'Unblock a user',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(type({ username: type('string') })),
  getUserEmails: oc
    .route({
      method: 'GET',
      path: '/user/emails',
      tags: ['user'],
      summary: "List the authenticated user's email addresses",
      successDescription: 'EmailList',
    })
    .output(type(EmailSchema).array()),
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
    .output(type(EmailSchema).array()),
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UserSchema).array()),
  getUserFollowing: oc
    .route({
      method: 'GET',
      path: '/user/following',
      tags: ['user'],
      summary: 'List the users that the authenticated user is following',
      successDescription: 'UserList',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UserSchema).array()),
  getUserFollowingUsername: oc
    .route({
      method: 'GET',
      path: '/user/following/{username}',
      tags: ['user'],
      summary: 'Check whether a user is followed by the authenticated user',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(type({ username: type('string') })),
  putUserFollowingUsername: oc
    .route({
      method: 'PUT',
      path: '/user/following/{username}',
      tags: ['user'],
      summary: 'Follow a user',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(type({ username: type('string') })),
  deleteUserFollowingUsername: oc
    .route({
      method: 'DELETE',
      path: '/user/following/{username}',
      tags: ['user'],
      summary: 'Unfollow a user',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(type({ username: type('string') })),
  getUserGpgKeyToken: oc
    .route({
      method: 'GET',
      path: '/user/gpg_key_token',
      tags: ['user'],
      summary: 'Get a Token to verify',
      successDescription: 'APIString is a string response',
    })
    .output(type('string')),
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(GPGKeySchema).array()),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(HookSchema).array()),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'active?': type('boolean').describe('Whether the webhook is active and will be triggered'),
        'authorization_header?': type('string').describe(
          'Authorization header to include in webhook requests, omitted keeps the current value unless the url changes',
        ),
        'branch_filter?': type('string').describe(
          'Branch filter pattern to determine which branches trigger the webhook, omitted keeps the current value',
        ),
        'config?': type({ '[string]': 'string' }).describe(
          'Configuration settings for the webhook',
        ),
        'events?': type('string[]').describe(
          'List of events that trigger this webhook, omitted or empty keeps the current events',
        ),
        'name?': type('string').describe('Optional human-readable name'),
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
      type({
        'fingerprint?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(PublicKeySchema).array()),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(OrganizationSchema).array()),
  getUserProjects: oc
    .route({
      method: 'GET',
      path: '/user/projects',
      tags: ['user'],
      summary: 'List your projects',
      successDescription: 'ProjectList',
    })
    .input(
      type({
        'state?': type("'open' | 'closed' | 'all'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ProjectSchema).array()),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'card_type?': type('string').describe('Card type: "text_only" or "images_and_text"'),
        'description?': type('string'),
        'state?': StateTypeSchema,
        'title?': type('string'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ProjectColumnSchema).array()),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'color?': type('string').describe('Column color in 6-digit hex format, e.g. #FF0000'),
        title: type('string'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_ids: type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('Every column ID of the project, in the desired left-to-right order'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'color?': type('string').describe('Column color in 6-digit hex format, e.g. #FF0000'),
        'sorting?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Position of the column within the project, between -128 and 127'),
        'title?': type('string'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(IssueSchema).array()),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        issue_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        issue_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        issue_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        column_id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Target column to move the issue into'),
        'sorting?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Position within the column, ascending. Omit to append. Negative values sort above\nthe rest, equal values are ordered newest first.',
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ProjectWorkflowSchema).array()),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'actions?': ProjectWorkflowActionsSchema,
        'enabled?': type('boolean').describe('defaults to true'),
        event: type('string'),
        'filters?': ProjectWorkflowFiltersSchema,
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        workflow_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        workflow_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        workflow_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'actions?': ProjectWorkflowActionsSchema,
        'enabled?': type('boolean'),
        'filters?': ProjectWorkflowFiltersSchema,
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(RepositorySchema).array()),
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(RepositorySchema).array()),
  getUserStarredOwnerRepo: oc
    .route({
      method: 'GET',
      path: '/user/starred/{owner}/{repo}',
      tags: ['user'],
      summary: 'Whether the authenticated is starring the repo',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(type({ owner: type('string'), repo: type('string') })),
  putUserStarredOwnerRepo: oc
    .route({
      method: 'PUT',
      path: '/user/starred/{owner}/{repo}',
      tags: ['user'],
      summary: 'Star the given repo',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(type({ owner: type('string'), repo: type('string') })),
  deleteUserStarredOwnerRepo: oc
    .route({
      method: 'DELETE',
      path: '/user/starred/{owner}/{repo}',
      tags: ['user'],
      summary: 'Unstar the given repo',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(type({ owner: type('string'), repo: type('string') })),
  getUserStopwatches: oc
    .route({
      method: 'GET',
      path: '/user/stopwatches',
      tags: ['user'],
      summary: 'Get list of all existing stopwatches',
      successDescription: 'StopWatchList',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(StopWatchSchema).array()),
  getUserSubscriptions: oc
    .route({
      method: 'GET',
      path: '/user/subscriptions',
      tags: ['user'],
      summary: 'List repositories watched by the authenticated user',
      successDescription: 'RepositoryList',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(RepositorySchema).array()),
  getUserTeams: oc
    .route({
      method: 'GET',
      path: '/user/teams',
      tags: ['user'],
      summary: 'List all the teams a user belongs to',
      successDescription: 'TeamList',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(TeamSchema).array()),
  getUserTimes: oc
    .route({
      method: 'GET',
      path: '/user/times',
      tags: ['user'],
      summary: "List the current user's tracked times",
      successDescription: 'TrackedTimeList',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'since?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'before?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
    )
    .output(type(TrackedTimeSchema).array()),
  getUsersSearch: oc
    .route({
      method: 'GET',
      path: '/users/search',
      tags: ['user'],
      summary: 'Search for users',
      successDescription: 'SearchResults of a successful search',
    })
    .input(
      type({
        'q?': type('string'),
        'uid?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': type(UserSchema).array(), 'ok?': 'boolean' })),
  getUsersUsername: oc
    .route({
      method: 'GET',
      path: '/users/{username}',
      tags: ['user'],
      summary: 'Get a user',
      successDescription: 'User',
    })
    .input(type({ username: type('string') }))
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
      type({
        username: type('string'),
        'only-performed-by?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ActivitySchema).array()),
  getUsersUsernameFollowers: oc
    .route({
      method: 'GET',
      path: '/users/{username}/followers',
      tags: ['user'],
      summary: "List the given user's followers",
      successDescription: 'UserList',
    })
    .input(
      type({
        username: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UserSchema).array()),
  getUsersUsernameFollowing: oc
    .route({
      method: 'GET',
      path: '/users/{username}/following',
      tags: ['user'],
      summary: 'List the users that the given user is following',
      successDescription: 'UserList',
    })
    .input(
      type({
        username: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(UserSchema).array()),
  getUsersUsernameFollowingTarget: oc
    .route({
      method: 'GET',
      path: '/users/{username}/following/{target}',
      tags: ['user'],
      summary: 'Check if one user is following another user',
      successStatus: 204,
      successDescription: 'APIEmpty is an empty response',
    })
    .input(type({ username: type('string'), target: type('string') })),
  getUsersUsernameGpgKeys: oc
    .route({
      method: 'GET',
      path: '/users/{username}/gpg_keys',
      tags: ['user'],
      summary: "List the given user's GPG keys",
      successDescription: 'GPGKeyList',
    })
    .input(
      type({
        username: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(GPGKeySchema).array()),
  getUsersUsernameHeatmap: oc
    .route({
      method: 'GET',
      path: '/users/{username}/heatmap',
      tags: ['user'],
      summary: "Get a user's heatmap",
      successDescription: 'UserHeatmapData',
    })
    .input(type({ username: type('string') }))
    .output(type(UserHeatmapDataSchema).array()),
  getUsersUsernameKeys: oc
    .route({
      method: 'GET',
      path: '/users/{username}/keys',
      tags: ['user'],
      summary: "List the given user's public keys",
      successDescription: 'PublicKeyList',
    })
    .input(
      type({
        username: type('string'),
        'fingerprint?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(PublicKeySchema).array()),
  getUsersUsernameOrgs: oc
    .route({
      method: 'GET',
      path: '/users/{username}/orgs',
      tags: ['organization'],
      summary: "List a user's organizations",
      successDescription: 'OrganizationList',
    })
    .input(
      type({
        username: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(OrganizationSchema).array()),
  getUsersUsernameOrgsOrgPermissions: oc
    .route({
      method: 'GET',
      path: '/users/{username}/orgs/{org}/permissions',
      tags: ['organization'],
      summary: 'Get user permissions in organization',
      successDescription: 'OrganizationPermissions',
    })
    .input(type({ username: type('string'), org: type('string') }))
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
      type({
        username: type('string'),
        'state?': type("'open' | 'closed' | 'all'"),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ProjectSchema).array()),
  getUsersUsernameRepos: oc
    .route({
      method: 'GET',
      path: '/users/{username}/repos',
      tags: ['user'],
      summary: 'List the repos owned by the given user',
      successDescription: 'RepositoryList',
    })
    .input(
      type({
        username: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(RepositorySchema).array()),
  getUsersUsernameStarred: oc
    .route({
      method: 'GET',
      path: '/users/{username}/starred',
      tags: ['user'],
      summary: 'The repos that the given user has starred',
      successDescription: 'RepositoryList',
    })
    .input(
      type({
        username: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(RepositorySchema).array()),
  getUsersUsernameSubscriptions: oc
    .route({
      method: 'GET',
      path: '/users/{username}/subscriptions',
      tags: ['user'],
      summary: 'List the repositories watched by a user',
      successDescription: 'RepositoryList',
    })
    .input(
      type({
        username: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(RepositorySchema).array()),
  getUsersUsernameTokens: oc
    .route({
      method: 'GET',
      path: '/users/{username}/tokens',
      tags: ['user'],
      summary: "List the authenticated user's access tokens",
      successDescription: 'AccessTokenList represents a list of API access token.',
    })
    .input(
      type({
        username: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(AccessTokenSchema).array()),
  postUsersUsernameTokens: oc
    .route({
      method: 'POST',
      path: '/users/{username}/tokens',
      tags: ['user'],
      summary: 'Create an access token',
      successStatus: 201,
      successDescription: 'AccessToken represents an API access token.',
    })
    .input(type({ username: type('string'), name: type('string'), 'scopes?': type('string[]') }))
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
    .input(type({ username: type('string'), token: type('string') })),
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

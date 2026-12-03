import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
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
  CreateHookOptionConfigSchema,
  CreatePullReviewCommentSchema,
  DeployKeySchema,
  ExternalTrackerSchema,
  ExternalWikiSchema,
  FileDeleteResponseSchema,
  FileResponseSchema,
  FilesResponseSchema,
  GitBlobResponseSchema,
  GitHookSchema,
  GitTreeResponseSchema,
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
  MakeLatestSchema,
  MergeQueueEntrySchema,
  MergeUpstreamResponseSchema,
  MigrateRepoOptionsSchema,
  MilestoneSchema,
  NewIssuePinsAllowedSchema,
  NoteSchema,
  NotificationThreadSchema,
  ProjectColumnSchema,
  ProjectSchema,
  ProjectWorkflowActionsSchema,
  ProjectWorkflowFiltersSchema,
  ProjectWorkflowSchema,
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
  StateTypeSchema,
  TagProtectionSchema,
  TagSchema,
  TeamSchema,
  TimelineCommentSchema,
  TopicNameSchema,
  TrackedTimeSchema,
  UserSchema,
  WatchInfoSchema,
  WikiCommitListSchema,
  WikiPageMetaDataSchema,
  WikiPageSchema,
} from '../components'

const t = initTRPC.create()

export const reposRouter = t.router({
  getReposIssuesSearch: t.procedure
    .input(
      v.object({
        state: v.optional(v.picklist(['open', 'closed', 'all']), 'open'),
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
        assigned: v.optional(v.boolean(), false),
        created: v.optional(v.boolean(), false),
        mentioned: v.optional(v.boolean(), false),
        review_requested: v.optional(v.boolean(), false),
        reviewed: v.optional(v.boolean(), false),
        owner: v.optional(v.string()),
        created_by: v.optional(v.string()),
        team: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
      }),
    )
    .output(v.array(IssueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposMigrate: t.procedure
    .input(MigrateRepoOptionsSchema)
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposSearch: t.procedure
    .input(
      v.partial(
        v.object({
          q: v.string(),
          topic: v.boolean(),
          includeDesc: v.boolean(),
          uid: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          priority_owner_id: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          team_id: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          starredBy: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          private: v.boolean(),
          is_private: v.boolean(),
          template: v.boolean(),
          archived: v.boolean(),
          mode: v.string(),
          exclusive: v.boolean(),
          sort: v.string(),
          order: v.string(),
          page: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(SearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepo: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(RepositorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepo: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepo: t.procedure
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
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsArtifacts: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), name: v.optional(v.string()) }))
    .output(ActionArtifactsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsArtifactsArtifactId: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), artifact_id: v.string() }))
    .output(ActionArtifactSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoActionsArtifactsArtifactId: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), artifact_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsArtifactsArtifactIdZip: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), artifact_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsJobs: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        status: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        sort: v.optional(v.string()),
        order: v.optional(v.string()),
      }),
    )
    .output(ActionWorkflowJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsJobsJobId: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), job_id: v.string() }))
    .output(ActionWorkflowJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsJobsJobIdLogs: t.procedure
    .input(
      v.object({ owner: v.string(), repo: v.string(), job_id: v.pipe(v.number(), v.integer()) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRunners: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), disabled: v.optional(v.boolean()) }))
    .output(ActionRunnersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsRunnersRegistrationToken: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRunnersRunnerId: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), runner_id: v.string() }))
    .output(ActionRunnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoActionsRunnersRunnerId: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), runner_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoActionsRunnersRunnerId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        runner_id: v.string(),
        disabled: v.boolean(),
      }),
    )
    .output(ActionRunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRuns: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        event: v.optional(v.string()),
        branch: v.optional(v.string()),
        status: v.optional(v.string()),
        actor: v.optional(v.string()),
        head_sha: v.optional(v.string()),
        exclude_pull_requests: v.optional(v.boolean()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ActionWorkflowRunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRunsRun: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), run: v.pipe(v.number(), v.integer()) }))
    .output(ActionWorkflowRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoActionsRunsRun: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), run: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsRunsRunApprove: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), run: v.pipe(v.number(), v.integer()) }))
    .output(ActionWorkflowRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRunsRunArtifacts: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        run: v.pipe(v.number(), v.integer()),
        name: v.optional(v.string()),
      }),
    )
    .output(ActionArtifactsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRunsRunAttemptsAttempt: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        run: v.pipe(v.number(), v.integer()),
        attempt: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(ActionWorkflowRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRunsRunAttemptsAttemptJobs: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        run: v.pipe(v.number(), v.integer()),
        attempt: v.pipe(v.number(), v.integer()),
        status: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ActionWorkflowJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsRunsRunCancel: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), run: v.pipe(v.number(), v.integer()) }))
    .output(ActionWorkflowRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsRunsRunForceCancel: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), run: v.pipe(v.number(), v.integer()) }))
    .output(ActionWorkflowRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRunsRunJobs: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        run: v.pipe(v.number(), v.integer()),
        status: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        sort: v.optional(v.string()),
        order: v.optional(v.string()),
      }),
    )
    .output(ActionWorkflowJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsRunsRunJobsJobIdRerun: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        run: v.pipe(v.number(), v.integer()),
        job_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(ActionWorkflowJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRunsRunLogs: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), run: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsRunsRunRerun: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), run: v.pipe(v.number(), v.integer()) }))
    .output(ActionWorkflowRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsRunsRunRerunFailedJobs: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), run: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsSecrets: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(SecretSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoActionsSecretsSecretname: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoActionsSecretsSecretname: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), secretname: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsTasks: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ActionTaskResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsVariables: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(ActionVariableSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsVariablesVariablename: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), variablename: v.string() }))
    .output(ActionVariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoActionsVariablesVariablename: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsVariablesVariablename: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoActionsVariablesVariablename: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), variablename: v.string() }))
    .output(ActionVariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsWorkflows: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(ActionWorkflowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsWorkflowsWorkflowId: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), workflow_id: v.string() }))
    .output(ActionWorkflowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoActionsWorkflowsWorkflowIdDisable: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), workflow_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsWorkflowsWorkflowIdDispatches: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        workflow_id: v.string(),
        return_run_details: v.optional(v.boolean()),
        scoped_workflow_source_repo_id: v.optional(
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
        inputs: v.optional(v.record(v.string(), v.string())),
        ref: v.pipe(v.string(), v.metadata({ examples: ['refs/heads/main'] })),
      }),
    )
    .output(RunDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoActionsWorkflowsWorkflowIdEnable: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), workflow_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsWorkflowsWorkflowIdRuns: t.procedure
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
        exclude_pull_requests: v.optional(v.boolean()),
        scoped_workflow_source_repo_id: v.optional(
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
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(ActionWorkflowRunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActivitiesFeeds: t.procedure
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
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(ActivitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoArchiveArchive: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        archive: v.string(),
        path: v.optional(v.array(v.string())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoAssignees: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoAssigneesAssignee: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), assignee: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoAvatar: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        image: v.optional(v.pipe(v.string(), v.description('image must be base64 encoded'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoAvatar: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoBranchProtections: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(v.array(BranchProtectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoBranchProtections: t.procedure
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
    .output(BranchProtectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoBranchProtectionsPriority: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoBranchProtectionsName: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), name: v.string() }))
    .output(BranchProtectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoBranchProtectionsName: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoBranchProtectionsName: t.procedure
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
    .output(BranchProtectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoBranches: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        q: v.optional(v.string()),
      }),
    )
    .output(v.array(BranchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoBranches: t.procedure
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
    .output(BranchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoBranchesBranch: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), branch: v.string() }))
    .output(BranchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoBranchesBranch: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoBranchesBranch: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), branch: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoBranchesBranch: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        branch: v.string(),
        name: v.pipe(v.string(), v.description('New branch name')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCodeSearch: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        q: v.string(),
        ref: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(CodeSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCollaborators: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCollaboratorsCollaborator: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), collaborator: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoCollaboratorsCollaborator: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoCollaboratorsCollaborator: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), collaborator: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCollaboratorsCollaboratorPermission: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), collaborator: v.string() }))
    .output(RepoCollaboratorPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCommits: t.procedure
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
        stat: v.optional(v.boolean()),
        verification: v.optional(v.boolean()),
        files: v.optional(v.boolean()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        not: v.optional(v.string()),
      }),
    )
    .output(v.array(CommitSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCommitsRefStatus: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        ref: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(CombinedStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCommitsRefStatuses: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        ref: v.string(),
        sort: v.optional(
          v.picklist(['oldest', 'recentupdate', 'leastupdate', 'leastindex', 'highestindex']),
        ),
        state: v.optional(v.picklist(['pending', 'success', 'error', 'failure', 'warning'])),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(CommitStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCommitsShaPull: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), sha: v.string() }))
    .output(PullRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCompareBasehead: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        basehead: v.string(),
        output: v.optional(v.picklist(['diff', 'patch'])),
        verification: v.optional(v.boolean()),
        files: v.optional(v.boolean()),
      }),
    )
    .output(CompareSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoContents: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), ref: v.optional(v.string()) }))
    .output(v.array(ContentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoContents: t.procedure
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
    .output(FilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoContentsExtFilepath: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        filepath: v.string(),
        ref: v.optional(v.string()),
        includes: v.optional(v.string()),
      }),
    )
    .output(ContentsExtResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoContentsFilepath: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        filepath: v.string(),
        ref: v.optional(v.string()),
      }),
    )
    .output(ContentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoContentsFilepath: t.procedure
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
    .output(FileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoContentsFilepath: t.procedure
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
    .output(FileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoContentsFilepath: t.procedure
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
    .output(FileDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoDiffpatch: t.procedure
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
    .output(FileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoEditorconfigFilepath: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        filepath: v.string(),
        ref: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoFileContents: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        ref: v.optional(v.string()),
        body: v.string(),
      }),
    )
    .output(v.array(ContentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoFileContents: t.procedure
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
    .output(v.array(ContentsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoForks: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(RepositorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoForks: t.procedure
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
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoGitBlobsSha: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), sha: v.string() }))
    .output(GitBlobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoGitCommitsSha: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        sha: v.string(),
        stat: v.optional(v.boolean()),
        verification: v.optional(v.boolean()),
        files: v.optional(v.boolean()),
      }),
    )
    .output(CommitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoGitCommitsShaDiffType: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        sha: v.string(),
        diffType: v.picklist(['diff', 'patch']),
      }),
    )
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoGitNotesSha: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        sha: v.string(),
        verification: v.optional(v.boolean()),
        files: v.optional(v.boolean()),
      }),
    )
    .output(NoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoGitRefs: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(v.array(ReferenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoGitRefsRef: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), ref: v.string() }))
    .output(v.array(ReferenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoGitTagsSha: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), sha: v.string() }))
    .output(AnnotatedTagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoGitTreesSha: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        sha: v.string(),
        recursive: v.optional(v.boolean()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(GitTreeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoHooks: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(HookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoHooks: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        active: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether the webhook should be active upon creation'),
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
    .output(HookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoHooksGit: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(v.array(GitHookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoHooksGitId: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), id: v.string() }))
    .output(GitHookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoHooksGitId: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoHooksGitId: t.procedure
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
    .output(GitHookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoHooksId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
    .output(HookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoHooksId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
  patchReposOwnerRepoHooksId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
    .output(HookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoHooksIdDeliveries: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(HookDeliverySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoHooksIdDeliveriesUuid: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
        uuid: v.string(),
      }),
    )
    .output(HookDeliverySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoHooksIdTests: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
        ref: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssueConfig: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(IssueConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssueConfigValidate: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(IssueConfigValidationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssueTemplates: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(v.array(IssueTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssues: t.procedure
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
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(IssueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssues: t.procedure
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
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesComments: t.procedure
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
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(CommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesCommentsId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
    .output(CommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesCommentsId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
  patchReposOwnerRepoIssuesCommentsId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
        body: v.pipe(v.string(), v.description('Body is the updated comment text content')),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesCommentsIdAssets: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
    .output(v.array(AttachmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesCommentsIdAssets: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
        name: v.optional(v.string()),
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesCommentsIdAssetsAttachmentId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
        attachment_id: v.pipe(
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
    .output(AttachmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesCommentsIdAssetsAttachmentId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
        attachment_id: v.pipe(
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
  patchReposOwnerRepoIssuesCommentsIdAssetsAttachmentId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
        attachment_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('Name is the new filename for the attachment')),
        ),
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesCommentsIdReactions: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
    .output(v.array(ReactionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesCommentsIdReactions: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
        content: v.optional(
          v.pipe(v.string(), v.description('The reaction content (e.g., emoji or reaction type)')),
        ),
      }),
    )
    .output(ReactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesCommentsIdReactions: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
        content: v.optional(
          v.pipe(v.string(), v.description('The reaction content (e.g., emoji or reaction type)')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesPinned: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(v.array(IssueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndex: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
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
    .output(IssueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndex: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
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
  patchReposOwnerRepoIssuesIndex: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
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
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexAssets: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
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
    .output(v.array(AttachmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexAssets: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        name: v.optional(v.string()),
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexAssetsAttachmentId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        attachment_id: v.pipe(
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
    .output(AttachmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexAssetsAttachmentId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        attachment_id: v.pipe(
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
  patchReposOwnerRepoIssuesIndexAssetsAttachmentId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        attachment_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('Name is the new filename for the attachment')),
        ),
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexAssignees: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        assignees: v.optional(v.array(v.string())),
      }),
    )
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexAssignees: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        assignees: v.optional(v.array(v.string())),
      }),
    )
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexAssigneesAssignee: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        assignee: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexBlocks: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(IssueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexBlocks: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), index: v.string() }))
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexBlocks: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), index: v.string() }))
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexComments: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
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
    .output(v.array(CommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexComments: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        body: v.pipe(v.string(), v.description('Body is the comment text content')),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexCommentsId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(v.number(), v.integer()),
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
  patchReposOwnerRepoIssuesIndexCommentsId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(v.number(), v.integer()),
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
        body: v.pipe(v.string(), v.description('Body is the updated comment text content')),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexDeadline: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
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
    .output(IssueDeadlineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexDependencies: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(IssueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexDependencies: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), index: v.string() }))
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexDependencies: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), index: v.string() }))
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexLabels: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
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
    .output(v.array(LabelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoIssuesIndexLabels: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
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
    .output(v.array(LabelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexLabels: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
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
    .output(v.array(LabelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexLabels: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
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
  deleteReposOwnerRepoIssuesIndexLabelsId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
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
  putReposOwnerRepoIssuesIndexLock: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        lock_reason: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexLock: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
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
  postReposOwnerRepoIssuesIndexPin: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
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
  deleteReposOwnerRepoIssuesIndexPin: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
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
  patchReposOwnerRepoIssuesIndexPinPosition: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        position: v.pipe(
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
  getReposOwnerRepoIssuesIndexReactions: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(ReactionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexReactions: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        content: v.optional(
          v.pipe(v.string(), v.description('The reaction content (e.g., emoji or reaction type)')),
        ),
      }),
    )
    .output(ReactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexReactions: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        content: v.optional(
          v.pipe(v.string(), v.description('The reaction content (e.g., emoji or reaction type)')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexStopwatchDelete: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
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
  postReposOwnerRepoIssuesIndexStopwatchStart: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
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
  postReposOwnerRepoIssuesIndexStopwatchStop: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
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
  getReposOwnerRepoIssuesIndexSubscriptions: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexSubscriptionsCheck: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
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
    .output(WatchInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoIssuesIndexSubscriptionsUser: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexSubscriptionsUser: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexTimeline: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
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
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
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
    .output(v.array(TimelineCommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexTimes: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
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
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(TrackedTimeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexTimes: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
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
    .output(TrackedTimeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexTimes: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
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
  deleteReposOwnerRepoIssuesIndexTimesId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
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
  getReposOwnerRepoKeys: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        key_id: v.optional(v.pipe(v.number(), v.integer())),
        fingerprint: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(DeployKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoKeys: t.procedure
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
    .output(DeployKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoKeysTokens: t.procedure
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
    .output(DeployKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoKeysId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
    .output(DeployKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoKeysId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
  getReposOwnerRepoLabels: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(LabelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoLabels: t.procedure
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
    .output(LabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoLabelsId: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), id: v.string() }))
    .output(LabelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoLabelsId: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoLabelsId: t.procedure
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
    .output(LabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoLanguages: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoLicenses: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoMediaFilepath: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        filepath: v.string(),
        ref: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoMergeQueueBranch: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        branch: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(MergeQueueEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoMergeQueueBranch: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), branch: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoMergeUpstream: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        branch: v.optional(v.string()),
        ff_only: v.optional(v.boolean()),
      }),
    )
    .output(MergeUpstreamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoMilestones: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        state: v.optional(v.string()),
        name: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(MilestoneSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoMilestones: t.procedure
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
    .output(MilestoneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoMilestonesId: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), id: v.string() }))
    .output(MilestoneSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoMilestonesId: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoMilestonesId: t.procedure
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
    .output(MilestoneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoMirrorSync: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoNewPinAllowed: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(NewIssuePinsAllowedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoNotifications: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        all: v.optional(v.boolean()),
        'status-types': v.optional(v.array(v.string())),
        'subject-type': v.optional(v.array(v.picklist(['issue', 'pull', 'commit', 'repository']))),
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
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(NotificationThreadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoNotifications: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        all: v.optional(v.string()),
        'status-types': v.optional(v.array(v.string())),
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
    .output(v.array(NotificationThreadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoProjects: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        state: v.optional(v.picklist(['open', 'closed', 'all']), 'open'),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(ProjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoProjects: t.procedure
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
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoProjectsId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoProjectsId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
  patchReposOwnerRepoProjectsId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
        card_type: v.optional(
          v.pipe(v.string(), v.description('Card type: "text_only" or "images_and_text"')),
        ),
        description: v.optional(v.string()),
        state: v.optional(StateTypeSchema),
        title: v.optional(v.string()),
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoProjectsIdColumns: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(ProjectColumnSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoProjectsIdColumns: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
        color: v.optional(
          v.pipe(v.string(), v.description('Column color in 6-digit hex format, e.g. #FF0000')),
        ),
        title: v.string(),
      }),
    )
    .output(ProjectColumnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoProjectsIdColumnsMove: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoProjectsIdColumnsColumnId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
        column_id: v.pipe(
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
    .output(ProjectColumnSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoProjectsIdColumnsColumnId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
        column_id: v.pipe(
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
  patchReposOwnerRepoProjectsIdColumnsColumnId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
        column_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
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
    .output(ProjectColumnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoProjectsIdColumnsColumnIdDefault: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
        column_id: v.pipe(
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
  getReposOwnerRepoProjectsIdColumnsColumnIdIssues: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
        column_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(IssueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoProjectsIdColumnsColumnIdIssuesIssueId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
        column_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issue_id: v.pipe(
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
  deleteReposOwnerRepoProjectsIdColumnsColumnIdIssuesIssueId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
        column_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        issue_id: v.pipe(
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
  postReposOwnerRepoProjectsIdIssuesIssueIdMove: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
        issue_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoProjectsIdWorkflows: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(ProjectWorkflowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoProjectsIdWorkflows: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
        actions: v.optional(ProjectWorkflowActionsSchema),
        enabled: v.optional(v.pipe(v.boolean(), v.description('defaults to true'))),
        event: v.string(),
        filters: v.optional(ProjectWorkflowFiltersSchema),
      }),
    )
    .output(ProjectWorkflowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoProjectsIdWorkflowsWorkflowId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
        workflow_id: v.pipe(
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
    .output(ProjectWorkflowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoProjectsIdWorkflowsWorkflowId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
        workflow_id: v.pipe(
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
  patchReposOwnerRepoProjectsIdWorkflowsWorkflowId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
        workflow_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        actions: v.optional(ProjectWorkflowActionsSchema),
        enabled: v.optional(v.boolean()),
        filters: v.optional(ProjectWorkflowFiltersSchema),
      }),
    )
    .output(ProjectWorkflowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPulls: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        base_branch: v.optional(v.string()),
        state: v.optional(v.picklist(['open', 'closed', 'all']), 'open'),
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
        labels: v.optional(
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
        poster: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
      }),
    )
    .output(v.array(PullRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPulls: t.procedure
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
    .output(PullRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsCommentsIdResolve: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
  postReposOwnerRepoPullsCommentsIdUnresolve: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
  getReposOwnerRepoPullsPinned: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(v.array(PullRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsBaseHead: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), base: v.string(), head: v.string() }))
    .output(PullRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsIndex: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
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
    .output(PullRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoPullsIndex: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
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
    .output(PullRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsIndexDiffType: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        diffType: v.picklist(['diff', 'patch']),
        binary: v.optional(v.boolean()),
      }),
    )
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsIndexCommentsIdReplies: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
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
        body: v.optional(v.string()),
      }),
    )
    .output(PullReviewCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsIndexCommits: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        verification: v.optional(v.boolean()),
        files: v.optional(v.boolean()),
      }),
    )
    .output(v.array(CommitSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsIndexFiles: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        'skip-to': v.optional(v.string()),
        whitespace: v.optional(
          v.picklist(['ignore-all', 'ignore-change', 'ignore-eol', 'show-all']),
        ),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(ChangedFileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsIndexMerge: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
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
  postReposOwnerRepoPullsIndexMerge: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoPullsIndexMerge: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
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
  getReposOwnerRepoPullsIndexMergeQueue: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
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
    .output(MergeQueueEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsIndexMergeQueue: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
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
    .output(MergeQueueEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoPullsIndexMergeQueue: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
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
  postReposOwnerRepoPullsIndexRequestedReviewers: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        reviewers: v.optional(v.array(v.string())),
        team_reviewers: v.optional(v.array(v.string())),
      }),
    )
    .output(v.array(PullReviewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoPullsIndexRequestedReviewers: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        reviewers: v.optional(v.array(v.string())),
        team_reviewers: v.optional(v.array(v.string())),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsIndexReviews: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(PullReviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsIndexReviews: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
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
    .output(PullReviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsIndexReviewsId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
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
    .output(PullReviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoPullsIndexReviewsId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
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
      }),
    )
    .output(PullReviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsIndexReviewsId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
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
        body: v.optional(v.string()),
        event: v.optional(ReviewStateTypeSchema),
      }),
    )
    .output(PullReviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoPullsIndexReviewsId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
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
  getReposOwnerRepoPullsIndexReviewsIdComments: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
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
    .output(v.array(PullReviewCommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsIndexReviewsIdDismissals: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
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
        message: v.optional(v.string()),
        priors: v.optional(v.boolean()),
      }),
    )
    .output(PullReviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsIndexReviewsIdUndismissals: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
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
    .output(PullReviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsIndexUpdate: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        index: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        style: v.optional(v.picklist(['merge', 'rebase'])),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPushMirrors: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(PushMirrorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPushMirrors: t.procedure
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
    .output(PushMirrorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPushMirrorsSync: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPushMirrorsName: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), name: v.string() }))
    .output(PushMirrorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoPushMirrorsName: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoRawFilepath: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        filepath: v.string(),
        ref: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoReleases: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        draft: v.optional(v.boolean()),
        'pre-release': v.optional(v.boolean()),
        tag_filter: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(ReleaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoReleases: t.procedure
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
    .output(ReleaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoReleasesLatest: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(ReleaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoReleasesTagsTag: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), tag: v.string() }))
    .output(ReleaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoReleasesTagsTag: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), tag: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoReleasesId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
    .output(ReleaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoReleasesId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
  patchReposOwnerRepoReleasesId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
    .output(ReleaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoReleasesIdAssets: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
    .output(v.array(AttachmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoReleasesIdAssets: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
        name: v.optional(v.string()),
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoReleasesIdAssetsAttachmentId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
        attachment_id: v.pipe(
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
    .output(AttachmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoReleasesIdAssetsAttachmentId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
        attachment_id: v.pipe(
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
  patchReposOwnerRepoReleasesIdAssetsAttachmentId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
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
        attachment_id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('Name is the new filename for the attachment')),
        ),
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoReviewers: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoSigningKeyGpg: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoSigningKeyPub: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoStargazers: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoStatusesSha: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        sha: v.string(),
        sort: v.optional(
          v.picklist(['oldest', 'recentupdate', 'leastupdate', 'leastindex', 'highestindex']),
        ),
        state: v.optional(v.picklist(['pending', 'success', 'error', 'failure', 'warning'])),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(CommitStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoStatusesSha: t.procedure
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
    .output(CommitStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoSubscribers: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoSubscription: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(WatchInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoSubscription: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(WatchInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoSubscription: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTagProtections: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(v.array(TagProtectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoTagProtections: t.procedure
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
    .output(TagProtectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTagProtectionsId: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), id: v.pipe(v.number(), v.integer()) }))
    .output(TagProtectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoTagProtectionsId: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoTagProtectionsId: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        id: v.pipe(v.number(), v.integer()),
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
    .output(TagProtectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTags: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoTags: t.procedure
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
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTagsTag: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), tag: v.string() }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoTagsTag: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), tag: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTeams: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(v.array(TeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTeamsTeam: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), team: v.string() }))
    .output(TeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoTeamsTeam: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), team: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoTeamsTeam: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), team: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTimes: t.procedure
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
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(TrackedTimeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTimesUser: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), user: v.string() }))
    .output(v.array(TrackedTimeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTopics: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(TopicNameSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoTopics: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        topics: v.optional(v.pipe(v.array(v.string()), v.description('list of topic names'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoTopicsTopic: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), topic: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoTopicsTopic: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), topic: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoTransfer: t.procedure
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
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoTransferAccept: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoTransferReject: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string() }))
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoWikiNew: t.procedure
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
    .output(WikiPageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoWikiPagePageName: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), pageName: v.string() }))
    .output(WikiPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoWikiPagePageName: t.procedure
    .input(v.object({ owner: v.string(), repo: v.string(), pageName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoWikiPagePageName: t.procedure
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
    .output(WikiPageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoWikiPages: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(v.array(WikiPageMetaDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoWikiRevisionsPageName: t.procedure
    .input(
      v.object({
        owner: v.string(),
        repo: v.string(),
        pageName: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(WikiCommitListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposTemplateOwnerTemplateRepoGenerate: t.procedure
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
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

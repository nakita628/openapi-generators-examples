import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        state: z.enum(['open', 'closed', 'all']).default('open').exactOptional(),
        labels: z.string().exactOptional(),
        milestones: z.string().exactOptional(),
        q: z.string().exactOptional(),
        type: z.enum(['issues', 'pulls']).exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
        assigned: z.boolean().default(false).exactOptional(),
        created: z.boolean().default(false).exactOptional(),
        mentioned: z.boolean().default(false).exactOptional(),
        review_requested: z.boolean().default(false).exactOptional(),
        reviewed: z.boolean().default(false).exactOptional(),
        owner: z.string().exactOptional(),
        created_by: z.string().exactOptional(),
        team: z.string().exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).exactOptional(),
      }),
    )
    .output(z.array(IssueSchema))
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
      z.object({
        q: z.string().exactOptional(),
        topic: z.boolean().exactOptional(),
        includeDesc: z.boolean().exactOptional(),
        uid: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        priority_owner_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        team_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        starredBy: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        private: z.boolean().exactOptional(),
        is_private: z.boolean().exactOptional(),
        template: z.boolean().exactOptional(),
        archived: z.boolean().exactOptional(),
        mode: z.string().exactOptional(),
        exclusive: z.boolean().exactOptional(),
        sort: z.string().exactOptional(),
        order: z.string().exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(SearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepo: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string() }))
    .output(RepositorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepo: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepo: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        allow_fast_forward_only_merge: z
          .boolean()
          .meta({
            description:
              'either `true` to allow fast-forward-only merging pull requests, or `false` to prevent fast-forward-only merging.',
          })
          .exactOptional(),
        allow_manual_merge: z
          .boolean()
          .meta({
            description:
              'either `true` to allow mark pr as merged manually, or `false` to prevent it.',
          })
          .exactOptional(),
        allow_merge_commits: z
          .boolean()
          .meta({
            description:
              'either `true` to allow merging pull requests with a merge commit, or `false` to prevent merging pull requests with merge commits.',
          })
          .exactOptional(),
        allow_merge_update: z
          .boolean()
          .meta({
            description:
              'either `true` to allow updating pull request branch by merge, or `false` to prevent it.',
          })
          .exactOptional(),
        allow_rebase: z
          .boolean()
          .meta({
            description:
              'either `true` to allow rebase-merging pull requests, or `false` to prevent rebase-merging.',
          })
          .exactOptional(),
        allow_rebase_explicit: z
          .boolean()
          .meta({
            description:
              'either `true` to allow rebase with explicit merge commits (--no-ff), or `false` to prevent rebase with explicit merge commits.',
          })
          .exactOptional(),
        allow_rebase_update: z
          .boolean()
          .meta({
            description:
              'either `true` to allow updating pull request branch by rebase, or `false` to prevent it.',
          })
          .exactOptional(),
        allow_squash_merge: z
          .boolean()
          .meta({
            description:
              'either `true` to allow squash-merging pull requests, or `false` to prevent squash-merging.',
          })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({ description: 'set to `true` to archive this repository.' })
          .exactOptional(),
        autodetect_manual_merge: z
          .boolean()
          .meta({
            description:
              'either `true` to enable AutodetectManualMerge, or `false` to prevent it. Note: In some special cases, misjudgments can occur.',
          })
          .exactOptional(),
        default_allow_maintainer_edit: z
          .boolean()
          .meta({ description: 'set to `true` to allow edits from maintainers by default' })
          .exactOptional(),
        default_branch: z
          .string()
          .meta({ description: 'sets the default branch for this repository.' })
          .exactOptional(),
        default_delete_branch_after_merge: z
          .boolean()
          .meta({ description: 'set to `true` to delete pr branch after merge by default' })
          .exactOptional(),
        default_merge_style: z
          .string()
          .meta({
            description:
              'set to a merge style to be used by this repository: "merge", "rebase", "rebase-merge", "squash", or "fast-forward-only".',
          })
          .exactOptional(),
        default_update_style: z
          .string()
          .meta({
            description:
              'set to an update style to be used by this repository: "merge" or "rebase".',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'a short description of the repository.' })
          .exactOptional(),
        enable_prune: z
          .boolean()
          .meta({
            description: 'enable prune - remove obsolete remote-tracking references when mirroring',
          })
          .exactOptional(),
        external_tracker: ExternalTrackerSchema.exactOptional(),
        external_wiki: ExternalWikiSchema.exactOptional(),
        has_actions: z
          .boolean()
          .meta({
            description: 'either `true` to enable actions unit, or `false` to disable them.',
          })
          .exactOptional(),
        has_code: z
          .boolean()
          .meta({
            description:
              'either `true` to enable code for this repository or `false` to disable it.',
          })
          .exactOptional(),
        has_issues: z
          .boolean()
          .meta({
            description:
              'either `true` to enable issues for this repository or `false` to disable them.',
          })
          .exactOptional(),
        has_packages: z
          .boolean()
          .meta({
            description: 'either `true` to enable packages unit, or `false` to disable them.',
          })
          .exactOptional(),
        has_projects: z
          .boolean()
          .meta({
            description: 'either `true` to enable project unit, or `false` to disable them.',
          })
          .exactOptional(),
        has_pull_requests: z
          .boolean()
          .meta({
            description:
              'either `true` to allow pull requests, or `false` to prevent pull request.',
          })
          .exactOptional(),
        has_releases: z
          .boolean()
          .meta({
            description: 'either `true` to enable releases unit, or `false` to disable them.',
          })
          .exactOptional(),
        has_wiki: z
          .boolean()
          .meta({
            description:
              'either `true` to enable the wiki for this repository or `false` to disable it.',
          })
          .exactOptional(),
        ignore_whitespace_conflicts: z
          .boolean()
          .meta({
            description:
              'either `true` to ignore whitespace for conflicts, or `false` to not ignore whitespace.',
          })
          .exactOptional(),
        internal_tracker: InternalTrackerSchema.exactOptional(),
        mirror_interval: z
          .string()
          .meta({ description: 'set to a string like `8h30m0s` to set the mirror interval time' })
          .exactOptional(),
        mirror_password: z
          .string()
          .meta({ description: 'authentication password for the remote repository (mirrors)' })
          .exactOptional(),
        mirror_token: z
          .string()
          .meta({ description: 'authentication token for the remote repository (mirrors)' })
          .exactOptional(),
        mirror_username: z
          .string()
          .meta({ description: 'authentication username for the remote repository (mirrors)' })
          .exactOptional(),
        name: z.string().meta({ description: 'name of the repository' }).exactOptional(),
        private: z
          .boolean()
          .meta({
            description:
              'either `true` to make the repository private or `false` to make it public.\nNote: you will get a 422 error if the organization restricts changing repository visibility to organization\nowners and a non-owner tries to change the value of private.',
          })
          .exactOptional(),
        projects_mode: z
          .string()
          .meta({
            description:
              '`repo` to only allow repo-level projects, `owner` to only allow owner projects, `all` to allow both.',
          })
          .exactOptional(),
        pull_requests_creation_restriction: z
          .string()
          .meta({
            description:
              'who is allowed to create pull requests: "reader" (default, any user with read access), "member" (must be a collaborator with read access) or "writer" (must be a collaborator with write access).',
          })
          .exactOptional(),
        squash_merge_commit_message: z
          .string()
          .meta({
            description:
              'set the default squash merge commit message body: "PR_BODY", "COMMIT_MESSAGES", or "BLANK".',
          })
          .exactOptional(),
        template: z
          .boolean()
          .meta({
            description:
              'either `true` to make this repository a template or `false` to make it a normal repository',
          })
          .exactOptional(),
        website: z
          .string()
          .meta({ description: 'a URL with more information about the repository.' })
          .exactOptional(),
      }),
    )
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsArtifacts: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), name: z.string().exactOptional() }))
    .output(ActionArtifactsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsArtifactsArtifactId: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), artifact_id: z.string() }))
    .output(ActionArtifactSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoActionsArtifactsArtifactId: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), artifact_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsArtifactsArtifactIdZip: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), artifact_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsJobs: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        status: z.string().exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        sort: z.string().exactOptional(),
        order: z.string().exactOptional(),
      }),
    )
    .output(ActionWorkflowJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsJobsJobId: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), job_id: z.string() }))
    .output(ActionWorkflowJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsJobsJobIdLogs: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), job_id: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRunners: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), disabled: z.boolean().exactOptional() }))
    .output(ActionRunnersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsRunnersRegistrationToken: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRunnersRunnerId: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), runner_id: z.string() }))
    .output(ActionRunnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoActionsRunnersRunnerId: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), runner_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoActionsRunnersRunnerId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        runner_id: z.string(),
        disabled: z.boolean(),
      }),
    )
    .output(ActionRunnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRuns: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        event: z.string().exactOptional(),
        branch: z.string().exactOptional(),
        status: z.string().exactOptional(),
        actor: z.string().exactOptional(),
        head_sha: z.string().exactOptional(),
        exclude_pull_requests: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(ActionWorkflowRunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRunsRun: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), run: z.int() }))
    .output(ActionWorkflowRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoActionsRunsRun: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), run: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsRunsRunApprove: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), run: z.int() }))
    .output(ActionWorkflowRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRunsRunArtifacts: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        run: z.int(),
        name: z.string().exactOptional(),
      }),
    )
    .output(ActionArtifactsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRunsRunAttemptsAttempt: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), run: z.int(), attempt: z.int() }))
    .output(ActionWorkflowRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRunsRunAttemptsAttemptJobs: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        run: z.int(),
        attempt: z.int(),
        status: z.string().exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(ActionWorkflowJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsRunsRunCancel: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), run: z.int() }))
    .output(ActionWorkflowRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsRunsRunForceCancel: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), run: z.int() }))
    .output(ActionWorkflowRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRunsRunJobs: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        run: z.int(),
        status: z.string().exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        sort: z.string().exactOptional(),
        order: z.string().exactOptional(),
      }),
    )
    .output(ActionWorkflowJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsRunsRunJobsJobIdRerun: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), run: z.int(), job_id: z.int() }))
    .output(ActionWorkflowJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRunsRunLogs: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), run: z.int() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsRunsRunRerun: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), run: z.int() }))
    .output(ActionWorkflowRunSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsRunsRunRerunFailedJobs: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), run: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsSecrets: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(SecretSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoActionsSecretsSecretname: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        secretname: z.string(),
        data: z.string().meta({ description: 'Data of the secret to update' }),
        description: z
          .string()
          .meta({ description: 'Description of the secret to update' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoActionsSecretsSecretname: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), secretname: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsTasks: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(ActionTaskResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsVariables: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(ActionVariableSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsVariablesVariablename: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), variablename: z.string() }))
    .output(ActionVariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoActionsVariablesVariablename: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        variablename: z.string(),
        description: z
          .string()
          .meta({ description: 'Description of the variable to update' })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              "New name for the variable. If the field is empty, the variable name won't be updated.",
          })
          .exactOptional(),
        value: z.string().meta({ description: 'Value of the variable to update' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsVariablesVariablename: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        variablename: z.string(),
        description: z
          .string()
          .meta({ description: 'Description of the variable to create' })
          .exactOptional(),
        value: z.string().meta({ description: 'Value of the variable to create' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoActionsVariablesVariablename: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), variablename: z.string() }))
    .output(ActionVariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsWorkflows: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string() }))
    .output(ActionWorkflowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsWorkflowsWorkflowId: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), workflow_id: z.string() }))
    .output(ActionWorkflowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoActionsWorkflowsWorkflowIdDisable: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), workflow_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsWorkflowsWorkflowIdDispatches: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        workflow_id: z.string(),
        return_run_details: z.boolean().exactOptional(),
        scoped_workflow_source_repo_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        inputs: z.record(z.string(), z.string()).exactOptional(),
        ref: z.string().meta({ examples: ['refs/heads/main'] }),
      }),
    )
    .output(RunDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoActionsWorkflowsWorkflowIdEnable: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), workflow_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsWorkflowsWorkflowIdRuns: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        workflow_id: z.string(),
        event: z.string().exactOptional(),
        branch: z.string().exactOptional(),
        status: z.string().exactOptional(),
        actor: z.string().exactOptional(),
        head_sha: z.string().exactOptional(),
        exclude_pull_requests: z.boolean().exactOptional(),
        scoped_workflow_source_repo_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(ActionWorkflowRunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActivitiesFeeds: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        date: z.iso.date().exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(ActivitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoArchiveArchive: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        archive: z.string(),
        path: z.array(z.string()).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoAssignees: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string() }))
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoAssigneesAssignee: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), assignee: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoAvatar: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        image: z.string().meta({ description: 'image must be base64 encoded' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoAvatar: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoBranchProtections: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string() }))
    .output(z.array(BranchProtectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoBranchProtections: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        approvals_whitelist_teams: z.array(z.string()).exactOptional(),
        approvals_whitelist_username: z.array(z.string()).exactOptional(),
        block_admin_merge_override: z.boolean().exactOptional(),
        block_on_codeowner_reviews: z.boolean().exactOptional(),
        block_on_official_review_requests: z.boolean().exactOptional(),
        block_on_outdated_branch: z.boolean().exactOptional(),
        block_on_rejected_reviews: z.boolean().exactOptional(),
        branch_name: z.string().exactOptional(),
        bypass_allowlist_teams: z.array(z.string()).exactOptional(),
        bypass_allowlist_usernames: z.array(z.string()).exactOptional(),
        deletion_allowlist_teams: z.array(z.string()).exactOptional(),
        deletion_allowlist_usernames: z.array(z.string()).exactOptional(),
        dismiss_stale_approvals: z.boolean().exactOptional(),
        enable_approvals_whitelist: z.boolean().exactOptional(),
        enable_bypass_allowlist: z.boolean().exactOptional(),
        enable_deletion: z.boolean().exactOptional(),
        enable_deletion_allowlist: z.boolean().exactOptional(),
        enable_force_push: z.boolean().exactOptional(),
        enable_force_push_allowlist: z
          .boolean()
          .meta({
            description:
              'EnableForcePushAllowlist only takes effect when enable_force_push is true',
          })
          .exactOptional(),
        enable_merge_whitelist: z.boolean().exactOptional(),
        enable_push: z.boolean().exactOptional(),
        enable_push_whitelist: z.boolean().exactOptional(),
        enable_status_check: z.boolean().exactOptional(),
        force_push_allowlist_deploy_keys: z.boolean().exactOptional(),
        force_push_allowlist_teams: z.array(z.string()).exactOptional(),
        force_push_allowlist_usernames: z.array(z.string()).exactOptional(),
        ignore_stale_approvals: z.boolean().exactOptional(),
        merge_queue: BranchProtectionMergeQueueOptionSchema.exactOptional(),
        merge_whitelist_teams: z.array(z.string()).exactOptional(),
        merge_whitelist_usernames: z.array(z.string()).exactOptional(),
        priority: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        protected_file_patterns: z.string().exactOptional(),
        push_whitelist_deploy_keys: z.boolean().exactOptional(),
        push_whitelist_teams: z.array(z.string()).exactOptional(),
        push_whitelist_usernames: z.array(z.string()).exactOptional(),
        require_merge_queue: z.boolean().exactOptional(),
        require_signed_commits: z.boolean().exactOptional(),
        required_approvals: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        rule_name: z.string().exactOptional(),
        status_check_contexts: z.array(z.string()).exactOptional(),
        unprotected_file_patterns: z.string().exactOptional(),
      }),
    )
    .output(BranchProtectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoBranchProtectionsPriority: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoBranchProtectionsName: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), name: z.string() }))
    .output(BranchProtectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoBranchProtectionsName: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoBranchProtectionsName: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        name: z.string(),
        approvals_whitelist_teams: z.array(z.string()).exactOptional(),
        approvals_whitelist_username: z.array(z.string()).exactOptional(),
        block_admin_merge_override: z.boolean().exactOptional(),
        block_on_codeowner_reviews: z.boolean().exactOptional(),
        block_on_official_review_requests: z.boolean().exactOptional(),
        block_on_outdated_branch: z.boolean().exactOptional(),
        block_on_rejected_reviews: z.boolean().exactOptional(),
        bypass_allowlist_teams: z.array(z.string()).exactOptional(),
        bypass_allowlist_usernames: z.array(z.string()).exactOptional(),
        deletion_allowlist_teams: z.array(z.string()).exactOptional(),
        deletion_allowlist_usernames: z.array(z.string()).exactOptional(),
        dismiss_stale_approvals: z.boolean().exactOptional(),
        enable_approvals_whitelist: z.boolean().exactOptional(),
        enable_bypass_allowlist: z.boolean().exactOptional(),
        enable_deletion: z.boolean().exactOptional(),
        enable_deletion_allowlist: z.boolean().exactOptional(),
        enable_force_push: z.boolean().exactOptional(),
        enable_force_push_allowlist: z.boolean().exactOptional(),
        enable_merge_whitelist: z.boolean().exactOptional(),
        enable_push: z.boolean().exactOptional(),
        enable_push_whitelist: z.boolean().exactOptional(),
        enable_status_check: z.boolean().exactOptional(),
        force_push_allowlist_deploy_keys: z.boolean().exactOptional(),
        force_push_allowlist_teams: z.array(z.string()).exactOptional(),
        force_push_allowlist_usernames: z.array(z.string()).exactOptional(),
        ignore_stale_approvals: z.boolean().exactOptional(),
        merge_queue: BranchProtectionMergeQueueOptionSchema.exactOptional(),
        merge_whitelist_teams: z.array(z.string()).exactOptional(),
        merge_whitelist_usernames: z.array(z.string()).exactOptional(),
        priority: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        protected_file_patterns: z.string().exactOptional(),
        push_whitelist_deploy_keys: z.boolean().exactOptional(),
        push_whitelist_teams: z.array(z.string()).exactOptional(),
        push_whitelist_usernames: z.array(z.string()).exactOptional(),
        require_merge_queue: z.boolean().exactOptional(),
        require_signed_commits: z.boolean().exactOptional(),
        required_approvals: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        status_check_contexts: z.array(z.string()).exactOptional(),
        unprotected_file_patterns: z.string().exactOptional(),
      }),
    )
    .output(BranchProtectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoBranches: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        q: z.string().exactOptional(),
      }),
    )
    .output(z.array(BranchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoBranches: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        new_branch_name: z.string().meta({ description: 'Name of the branch to create' }),
        old_branch_name: z
          .string()
          .meta({ description: 'Name of the old branch to create from' })
          .exactOptional(),
        old_ref_name: z
          .string()
          .meta({ description: 'Name of the old branch/tag/commit to create from' })
          .exactOptional(),
      }),
    )
    .output(BranchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoBranchesBranch: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), branch: z.string() }))
    .output(BranchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoBranchesBranch: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        branch: z.string(),
        force: z
          .boolean()
          .meta({ description: 'Force update even if the change is not a fast-forward' })
          .exactOptional(),
        new_commit_id: z
          .string()
          .meta({ description: 'New commit SHA (or any ref) the branch should point to' }),
        old_commit_id: z
          .string()
          .meta({
            description:
              'Expected old commit SHA of the branch; if provided it must match the current tip',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoBranchesBranch: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), branch: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoBranchesBranch: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        branch: z.string(),
        name: z.string().meta({ description: 'New branch name' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCodeSearch: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        q: z.string(),
        ref: z.string().exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(CodeSearchResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCollaborators: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCollaboratorsCollaborator: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), collaborator: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoCollaboratorsCollaborator: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        collaborator: z.string(),
        permission: RepoWritePermissionSchema.meta({
          description: 'Permission level to grant the collaborator',
        }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoCollaboratorsCollaborator: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), collaborator: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCollaboratorsCollaboratorPermission: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), collaborator: z.string() }))
    .output(RepoCollaboratorPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCommits: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        sha: z.string().exactOptional(),
        path: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        stat: z.boolean().exactOptional(),
        verification: z.boolean().exactOptional(),
        files: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        not: z.string().exactOptional(),
      }),
    )
    .output(z.array(CommitSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCommitsRefStatus: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        ref: z.string(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(CombinedStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCommitsRefStatuses: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        ref: z.string(),
        sort: z
          .enum(['oldest', 'recentupdate', 'leastupdate', 'leastindex', 'highestindex'])
          .exactOptional(),
        state: z.enum(['pending', 'success', 'error', 'failure', 'warning']).exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(CommitStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCommitsShaPull: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), sha: z.string() }))
    .output(PullRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCompareBasehead: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        basehead: z.string(),
        output: z.enum(['diff', 'patch']).exactOptional(),
        verification: z.boolean().exactOptional(),
        files: z.boolean().exactOptional(),
      }),
    )
    .output(CompareSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoContents: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), ref: z.string().exactOptional() }))
    .output(z.array(ContentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoContents: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        author: IdentitySchema.exactOptional(),
        branch: z
          .string()
          .meta({
            description:
              'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
          })
          .exactOptional(),
        committer: IdentitySchema.exactOptional(),
        dates: CommitDateOptionsSchema.exactOptional(),
        files: z.array(ChangeFileOperationSchema).meta({ description: 'list of file operations' }),
        force_push: z
          .boolean()
          .meta({
            description:
              'force_push (optional) will do a force-push if the new branch already exists',
          })
          .exactOptional(),
        message: z
          .string()
          .meta({
            description:
              'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
          })
          .exactOptional(),
        new_branch: z
          .string()
          .meta({
            description:
              'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
          })
          .exactOptional(),
        signoff: z
          .boolean()
          .meta({
            description:
              'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
          })
          .exactOptional(),
      }),
    )
    .output(FilesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoContentsExtFilepath: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        filepath: z.string(),
        ref: z.string().exactOptional(),
        includes: z.string().exactOptional(),
      }),
    )
    .output(ContentsExtResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoContentsFilepath: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        filepath: z.string(),
        ref: z.string().exactOptional(),
      }),
    )
    .output(ContentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoContentsFilepath: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        filepath: z.string(),
        author: IdentitySchema.exactOptional(),
        branch: z
          .string()
          .meta({
            description:
              'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
          })
          .exactOptional(),
        committer: IdentitySchema.exactOptional(),
        content: z.string().meta({ description: 'content must be base64 encoded' }),
        dates: CommitDateOptionsSchema.exactOptional(),
        force_push: z
          .boolean()
          .meta({
            description:
              'force_push (optional) will do a force-push if the new branch already exists',
          })
          .exactOptional(),
        from_path: z
          .string()
          .meta({
            description:
              'from_path (optional) is the path of the original file which will be moved/renamed to the path in the URL',
          })
          .exactOptional(),
        message: z
          .string()
          .meta({
            description:
              'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
          })
          .exactOptional(),
        new_branch: z
          .string()
          .meta({
            description:
              'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
          })
          .exactOptional(),
        sha: z
          .string()
          .meta({
            description:
              'the blob ID (SHA) for the file that already exists to update, or leave it empty to create a new file',
          })
          .exactOptional(),
        signoff: z
          .boolean()
          .meta({
            description:
              'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
          })
          .exactOptional(),
      }),
    )
    .output(FileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoContentsFilepath: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        filepath: z.string(),
        author: IdentitySchema.exactOptional(),
        branch: z
          .string()
          .meta({
            description:
              'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
          })
          .exactOptional(),
        committer: IdentitySchema.exactOptional(),
        content: z.string().meta({ description: 'content must be base64 encoded' }),
        dates: CommitDateOptionsSchema.exactOptional(),
        force_push: z
          .boolean()
          .meta({
            description:
              'force_push (optional) will do a force-push if the new branch already exists',
          })
          .exactOptional(),
        message: z
          .string()
          .meta({
            description:
              'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
          })
          .exactOptional(),
        new_branch: z
          .string()
          .meta({
            description:
              'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
          })
          .exactOptional(),
        signoff: z
          .boolean()
          .meta({
            description:
              'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
          })
          .exactOptional(),
      }),
    )
    .output(FileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoContentsFilepath: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        filepath: z.string(),
        author: IdentitySchema.exactOptional(),
        branch: z
          .string()
          .meta({
            description:
              'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
          })
          .exactOptional(),
        committer: IdentitySchema.exactOptional(),
        dates: CommitDateOptionsSchema.exactOptional(),
        force_push: z
          .boolean()
          .meta({
            description:
              'force_push (optional) will do a force-push if the new branch already exists',
          })
          .exactOptional(),
        message: z
          .string()
          .meta({
            description:
              'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
          })
          .exactOptional(),
        new_branch: z
          .string()
          .meta({
            description:
              'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
          })
          .exactOptional(),
        sha: z.string().meta({ description: 'the blob ID (SHA) for the file to delete' }),
        signoff: z
          .boolean()
          .meta({
            description:
              'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
          })
          .exactOptional(),
      }),
    )
    .output(FileDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoDiffpatch: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        author: IdentitySchema.exactOptional(),
        branch: z
          .string()
          .meta({
            description:
              'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
          })
          .exactOptional(),
        committer: IdentitySchema.exactOptional(),
        content: z.string(),
        dates: CommitDateOptionsSchema.exactOptional(),
        force_push: z
          .boolean()
          .meta({
            description:
              'force_push (optional) will do a force-push if the new branch already exists',
          })
          .exactOptional(),
        message: z
          .string()
          .meta({
            description:
              'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
          })
          .exactOptional(),
        new_branch: z
          .string()
          .meta({
            description:
              'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
          })
          .exactOptional(),
        signoff: z
          .boolean()
          .meta({
            description:
              'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
          })
          .exactOptional(),
      }),
    )
    .output(FileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoEditorconfigFilepath: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        filepath: z.string(),
        ref: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoFileContents: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        ref: z.string().exactOptional(),
        body: z.string(),
      }),
    )
    .output(z.array(ContentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoFileContents: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        ref: z.string().exactOptional(),
        files: z
          .array(z.string())
          .meta({ description: 'Files is the list of file paths to retrieve' })
          .exactOptional(),
      }),
    )
    .output(z.array(ContentsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoForks: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(RepositorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoForks: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        name: z.string().meta({ description: 'name of the forked repository' }).exactOptional(),
        organization: z
          .string()
          .meta({ description: 'organization name, if forking into an organization' })
          .exactOptional(),
      }),
    )
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoGitBlobsSha: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), sha: z.string() }))
    .output(GitBlobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoGitCommitsSha: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        sha: z.string(),
        stat: z.boolean().exactOptional(),
        verification: z.boolean().exactOptional(),
        files: z.boolean().exactOptional(),
      }),
    )
    .output(CommitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoGitCommitsShaDiffType: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        sha: z.string(),
        diffType: z.enum(['diff', 'patch']),
      }),
    )
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoGitNotesSha: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        sha: z.string(),
        verification: z.boolean().exactOptional(),
        files: z.boolean().exactOptional(),
      }),
    )
    .output(NoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoGitRefs: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string() }))
    .output(z.array(ReferenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoGitRefsRef: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), ref: z.string() }))
    .output(z.array(ReferenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoGitTagsSha: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), sha: z.string() }))
    .output(AnnotatedTagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoGitTreesSha: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        sha: z.string(),
        recursive: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
      }),
    )
    .output(GitTreeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoHooks: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(HookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoHooks: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        active: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether the webhook should be active upon creation' })
          .exactOptional(),
        authorization_header: z
          .string()
          .meta({ description: 'Authorization header to include in webhook requests' })
          .exactOptional(),
        branch_filter: z
          .string()
          .meta({
            description: 'Branch filter pattern to determine which branches trigger the webhook',
          })
          .exactOptional(),
        config: CreateHookOptionConfigSchema,
        events: z
          .array(z.string())
          .meta({ description: 'List of events that will trigger this webhook' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Optional human-readable name for the webhook' })
          .exactOptional(),
        type: z
          .enum([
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
          ])
          .meta({ description: 'The type of the webhook to create' }),
      }),
    )
    .output(HookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoHooksGit: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string() }))
    .output(z.array(GitHookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoHooksGitId: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), id: z.string() }))
    .output(GitHookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoHooksGitId: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoHooksGitId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z.string(),
        content: z
          .string()
          .meta({ description: 'Content is the new script content for the hook' })
          .exactOptional(),
      }),
    )
    .output(GitHookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoHooksId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(HookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoHooksId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoHooksId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        active: z
          .boolean()
          .meta({ description: 'Whether the webhook is active and will be triggered' })
          .exactOptional(),
        authorization_header: z
          .string()
          .meta({
            description:
              'Authorization header to include in webhook requests, omitted keeps the current value unless the url changes',
          })
          .exactOptional(),
        branch_filter: z
          .string()
          .meta({
            description:
              'Branch filter pattern to determine which branches trigger the webhook, omitted keeps the current value',
          })
          .exactOptional(),
        config: z
          .record(z.string(), z.string())
          .meta({ description: 'Configuration settings for the webhook' })
          .exactOptional(),
        events: z
          .array(z.string())
          .meta({
            description:
              'List of events that trigger this webhook, omitted or empty keeps the current events',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Optional human-readable name' }).exactOptional(),
      }),
    )
    .output(HookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoHooksIdDeliveries: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(HookDeliverySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoHooksIdDeliveriesUuid: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        uuid: z.string(),
      }),
    )
    .output(HookDeliverySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoHooksIdTests: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        ref: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssueConfig: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string() }))
    .output(IssueConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssueConfigValidate: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string() }))
    .output(IssueConfigValidationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssueTemplates: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string() }))
    .output(z.array(IssueTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssues: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        state: z.enum(['closed', 'open', 'all']).exactOptional(),
        labels: z.string().exactOptional(),
        q: z.string().exactOptional(),
        type: z.enum(['issues', 'pulls']).exactOptional(),
        milestones: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
        created_by: z.string().exactOptional(),
        assigned_by: z.string().exactOptional(),
        mentioned_by: z.string().exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(IssueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssues: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        assignee: z.string().meta({ description: 'deprecated', deprecated: true }).exactOptional(),
        assignees: z.array(z.string()).exactOptional(),
        body: z.string().exactOptional(),
        closed: z.boolean().exactOptional(),
        due_date: z.iso.datetime({ offset: true }).exactOptional(),
        labels: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({ description: 'list of label ids' })
          .exactOptional(),
        milestone: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'milestone id' })
          .exactOptional(),
        projects: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({ description: 'list of project ids' })
          .exactOptional(),
        ref: z.string().exactOptional(),
        title: z.string(),
      }),
    )
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesComments: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(CommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesCommentsId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(CommentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesCommentsId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoIssuesCommentsId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        body: z.string().meta({ description: 'Body is the updated comment text content' }),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesCommentsIdAssets: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.array(AttachmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesCommentsIdAssets: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z.string().exactOptional(),
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesCommentsIdAssetsAttachmentId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        attachment_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(AttachmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesCommentsIdAssetsAttachmentId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        attachment_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoIssuesCommentsIdAssetsAttachmentId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        attachment_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z
          .string()
          .meta({ description: 'Name is the new filename for the attachment' })
          .exactOptional(),
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesCommentsIdReactions: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.array(ReactionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesCommentsIdReactions: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        content: z
          .string()
          .meta({ description: 'The reaction content (e.g., emoji or reaction type)' })
          .exactOptional(),
      }),
    )
    .output(ReactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesCommentsIdReactions: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        content: z
          .string()
          .meta({ description: 'The reaction content (e.g., emoji or reaction type)' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesPinned: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string() }))
    .output(z.array(IssueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndex: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(IssueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndex: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoIssuesIndex: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        assignee: z.string().meta({ description: 'deprecated', deprecated: true }).exactOptional(),
        assignees: z.array(z.string()).exactOptional(),
        body: z.string().exactOptional(),
        content_version: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The current version of the issue content to detect conflicts during editing',
          })
          .exactOptional(),
        due_date: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Deadline is the updated due date for the issue, use null or empty string to remove the deadline',
          })
          .exactOptional(),
        milestone: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        projects: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({ description: 'list of project ids to set (replaces existing projects)' })
          .exactOptional(),
        ref: z.string().exactOptional(),
        state: z.string().exactOptional(),
        title: z.string().exactOptional(),
        unset_due_date: z.boolean().exactOptional(),
      }),
    )
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexAssets: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.array(AttachmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexAssets: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z.string().exactOptional(),
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexAssetsAttachmentId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        attachment_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(AttachmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexAssetsAttachmentId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        attachment_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoIssuesIndexAssetsAttachmentId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        attachment_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z
          .string()
          .meta({ description: 'Name is the new filename for the attachment' })
          .exactOptional(),
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexAssignees: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        assignees: z.array(z.string()).exactOptional(),
      }),
    )
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexAssignees: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        assignees: z.array(z.string()).exactOptional(),
      }),
    )
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexAssigneesAssignee: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        assignee: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexBlocks: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z.string(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(IssueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexBlocks: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), index: z.string() }))
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexBlocks: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), index: z.string() }))
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexComments: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.array(CommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexComments: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        body: z.string().meta({ description: 'Body is the comment text content' }),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexCommentsId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z.int(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoIssuesIndexCommentsId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z.int(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        body: z.string().meta({ description: 'Body is the updated comment text content' }),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexDeadline: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        due_date: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Deadline is the updated due date for the issue or pull request, use null or empty string to remove the deadline',
          })
          .exactOptional(),
      }),
    )
    .output(IssueDeadlineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexDependencies: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z.string(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(IssueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexDependencies: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), index: z.string() }))
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexDependencies: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), index: z.string() }))
    .output(IssueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexLabels: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.array(LabelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoIssuesIndexLabels: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        labels: z
          .array(z.any())
          .meta({
            description:
              'Labels can be a list of integers representing label IDs\nor a list of strings representing label names.\nIf a repository label and an organization label share a name,\nthe repository label is used.',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(LabelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexLabels: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        labels: z
          .array(z.any())
          .meta({
            description:
              'Labels can be a list of integers representing label IDs\nor a list of strings representing label names.\nIf a repository label and an organization label share a name,\nthe repository label is used.',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(LabelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexLabels: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexLabelsId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoIssuesIndexLock: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        lock_reason: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexLock: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexPin: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexPin: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoIssuesIndexPinPosition: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        position: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexReactions: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(ReactionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexReactions: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        content: z
          .string()
          .meta({ description: 'The reaction content (e.g., emoji or reaction type)' })
          .exactOptional(),
      }),
    )
    .output(ReactionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexReactions: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        content: z
          .string()
          .meta({ description: 'The reaction content (e.g., emoji or reaction type)' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexStopwatchDelete: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexStopwatchStart: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexStopwatchStop: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexSubscriptions: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexSubscriptionsCheck: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(WatchInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoIssuesIndexSubscriptionsUser: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexSubscriptionsUser: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexTimeline: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.array(TimelineCommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexTimes: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        user: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(TrackedTimeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexTimes: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        created: z.iso.datetime({ offset: true }).exactOptional(),
        time: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'time in seconds' }),
        user_name: z
          .string()
          .meta({
            description: 'username of the user who spent the time working on the issue (optional)',
          })
          .exactOptional(),
      }),
    )
    .output(TrackedTimeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexTimes: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexTimesId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoKeys: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        key_id: z.int().exactOptional(),
        fingerprint: z.string().exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(DeployKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoKeys: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        key: z.string().meta({ description: 'An armored SSH key to add' }),
        read_only: z
          .boolean()
          .meta({ description: 'Describe if the key has only read access or read/write' })
          .exactOptional(),
        title: z.string().meta({ description: 'Title of the key to add' }),
      }),
    )
    .output(DeployKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoKeysTokens: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        read_only: z
          .boolean()
          .meta({ description: 'Describe if the token has only read access or read/write' })
          .exactOptional(),
        title: z.string().meta({ description: 'Title of the token to add' }),
      }),
    )
    .output(DeployKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoKeysId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(DeployKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoKeysId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoLabels: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(LabelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoLabels: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        color: z.string().meta({ examples: ['#00aabb'] }),
        description: z
          .string()
          .meta({
            description: "Description provides additional context about the label's purpose",
          })
          .exactOptional(),
        exclusive: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        is_archived: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        name: z.string().meta({ description: 'Name is the display name for the new label' }),
      }),
    )
    .output(LabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoLabelsId: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), id: z.string() }))
    .output(LabelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoLabelsId: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoLabelsId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z.string(),
        color: z
          .string()
          .meta({ examples: ['#00aabb'] })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: "Description provides additional context about the label's purpose",
          })
          .exactOptional(),
        exclusive: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        is_archived: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name is the new display name for the label' })
          .exactOptional(),
      }),
    )
    .output(LabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoLanguages: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string() }))
    .output(
      z.record(
        z.string(),
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoLicenses: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoMediaFilepath: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        filepath: z.string(),
        ref: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoMergeQueueBranch: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        branch: z.string(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(MergeQueueEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoMergeQueueBranch: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), branch: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoMergeUpstream: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        branch: z.string().exactOptional(),
        ff_only: z.boolean().exactOptional(),
      }),
    )
    .output(MergeUpstreamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoMilestones: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        state: z.string().exactOptional(),
        name: z.string().exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(MilestoneSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoMilestones: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        description: z
          .string()
          .meta({ description: 'Description provides details about the milestone' })
          .exactOptional(),
        due_on: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Deadline is the due date for the milestone' })
          .exactOptional(),
        state: StateTypeSchema.meta({
          description: 'State indicates the initial state of the milestone',
        }).exactOptional(),
        title: z
          .string()
          .meta({ description: 'Title is the title of the new milestone' })
          .exactOptional(),
      }),
    )
    .output(MilestoneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoMilestonesId: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), id: z.string() }))
    .output(MilestoneSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoMilestonesId: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoMilestonesId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z.string(),
        description: z
          .string()
          .meta({ description: 'Description provides updated details about the milestone' })
          .exactOptional(),
        due_on: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Deadline is the due date for the milestone, use null or empty string to remove the deadline',
          })
          .exactOptional(),
        state: StateTypeSchema.meta({
          description: 'State indicates the updated state of the milestone',
        }).exactOptional(),
        title: z
          .string()
          .meta({ description: 'Title is the updated title of the milestone' })
          .exactOptional(),
      }),
    )
    .output(MilestoneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoMirrorSync: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoNewPinAllowed: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string() }))
    .output(NewIssuePinsAllowedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoNotifications: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        all: z.boolean().exactOptional(),
        'status-types': z.array(z.string()).exactOptional(),
        'subject-type': z.array(z.enum(['issue', 'pull', 'commit', 'repository'])).exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(NotificationThreadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoNotifications: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        all: z.string().exactOptional(),
        'status-types': z.array(z.string()).exactOptional(),
        'to-status': z.string().exactOptional(),
        last_read_at: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.array(NotificationThreadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoProjects: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        state: z.enum(['open', 'closed', 'all']).default('open').exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(ProjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoProjects: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        card_type: z
          .string()
          .meta({ description: 'Card type: "text_only" or "images_and_text"' })
          .exactOptional(),
        description: z.string().exactOptional(),
        template_type: z
          .string()
          .meta({ description: 'Template type: "none", "basic_kanban" or "bug_triage"' })
          .exactOptional(),
        title: z.string(),
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoProjectsId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoProjectsId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoProjectsId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        card_type: z
          .string()
          .meta({ description: 'Card type: "text_only" or "images_and_text"' })
          .exactOptional(),
        description: z.string().exactOptional(),
        state: StateTypeSchema.exactOptional(),
        title: z.string().exactOptional(),
      }),
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoProjectsIdColumns: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(ProjectColumnSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoProjectsIdColumns: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        color: z
          .string()
          .meta({ description: 'Column color in 6-digit hex format, e.g. #FF0000' })
          .exactOptional(),
        title: z.string(),
      }),
    )
    .output(ProjectColumnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoProjectsIdColumnsMove: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        column_ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description: 'Every column ID of the project, in the desired left-to-right order',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoProjectsIdColumnsColumnId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        column_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ProjectColumnSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoProjectsIdColumnsColumnId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        column_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoProjectsIdColumnsColumnId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        column_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        color: z
          .string()
          .meta({ description: 'Column color in 6-digit hex format, e.g. #FF0000' })
          .exactOptional(),
        sorting: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Position of the column within the project, between -128 and 127' })
          .exactOptional(),
        title: z.string().exactOptional(),
      }),
    )
    .output(ProjectColumnSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoProjectsIdColumnsColumnIdDefault: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        column_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoProjectsIdColumnsColumnIdIssues: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        column_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(IssueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoProjectsIdColumnsColumnIdIssuesIssueId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        column_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        issue_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoProjectsIdColumnsColumnIdIssuesIssueId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        column_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        issue_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoProjectsIdIssuesIssueIdMove: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        issue_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        column_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Target column to move the issue into' }),
        sorting: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Position within the column, ascending. Omit to append. Negative values sort above\nthe rest, equal values are ordered newest first.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoProjectsIdWorkflows: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(ProjectWorkflowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoProjectsIdWorkflows: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        actions: ProjectWorkflowActionsSchema.exactOptional(),
        enabled: z.boolean().meta({ description: 'defaults to true' }).exactOptional(),
        event: z.string(),
        filters: ProjectWorkflowFiltersSchema.exactOptional(),
      }),
    )
    .output(ProjectWorkflowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoProjectsIdWorkflowsWorkflowId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        workflow_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ProjectWorkflowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoProjectsIdWorkflowsWorkflowId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        workflow_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoProjectsIdWorkflowsWorkflowId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        workflow_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        actions: ProjectWorkflowActionsSchema.exactOptional(),
        enabled: z.boolean().exactOptional(),
        filters: ProjectWorkflowFiltersSchema.exactOptional(),
      }),
    )
    .output(ProjectWorkflowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPulls: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        base_branch: z.string().exactOptional(),
        state: z.enum(['open', 'closed', 'all']).default('open').exactOptional(),
        sort: z
          .enum([
            'oldest',
            'recentupdate',
            'recentclose',
            'leastupdate',
            'mostcomment',
            'leastcomment',
            'priority',
          ])
          .exactOptional(),
        milestone: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        labels: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .exactOptional(),
        poster: z.string().exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        limit: z.int().min(0).exactOptional(),
      }),
    )
    .output(z.array(PullRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPulls: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        allow_maintainer_edit: z
          .boolean()
          .meta({ description: 'Whether maintainers can edit the pull request' })
          .exactOptional(),
        assignee: z.string().meta({ description: 'The primary assignee username' }).exactOptional(),
        assignees: z
          .array(z.string())
          .meta({ description: 'The list of assignee usernames' })
          .exactOptional(),
        base: z
          .string()
          .meta({ description: 'The base branch for the pull request' })
          .exactOptional(),
        body: z
          .string()
          .meta({ description: 'The description body of the pull request' })
          .exactOptional(),
        due_date: z.iso.datetime({ offset: true }).exactOptional(),
        head: z
          .string()
          .meta({
            description:
              "The head branch for the pull request, it could be a branch name on the base repository or\na form like `<username>:<branch>` which refers to the user's fork repository's branch.",
          })
          .exactOptional(),
        labels: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({ description: 'The list of label IDs to assign to the pull request' })
          .exactOptional(),
        milestone: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The milestone ID to assign to the pull request' })
          .exactOptional(),
        reviewers: z
          .array(z.string())
          .meta({ description: 'The list of reviewer usernames' })
          .exactOptional(),
        team_reviewers: z
          .array(z.string())
          .meta({ description: 'The list of team reviewer names' })
          .exactOptional(),
        title: z.string().meta({ description: 'The title of the pull request' }).exactOptional(),
      }),
    )
    .output(PullRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsCommentsIdResolve: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsCommentsIdUnresolve: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsPinned: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string() }))
    .output(z.array(PullRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsBaseHead: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), base: z.string(), head: z.string() }))
    .output(PullRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsIndex: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(PullRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoPullsIndex: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        allow_maintainer_edit: z
          .boolean()
          .meta({ description: 'Whether to allow maintainer edits' })
          .exactOptional(),
        assignee: z
          .string()
          .meta({ description: 'The new primary assignee username' })
          .exactOptional(),
        assignees: z
          .array(z.string())
          .meta({ description: 'The new list of assignee usernames' })
          .exactOptional(),
        base: z
          .string()
          .meta({ description: 'The new base branch for the pull request' })
          .exactOptional(),
        body: z
          .string()
          .meta({ description: 'The new description body for the pull request' })
          .exactOptional(),
        content_version: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The current version of the pull request content to detect conflicts during editing',
          })
          .exactOptional(),
        due_date: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'Deadline is the updated due date for the pull request, use null or empty string to remove the deadline',
          })
          .exactOptional(),
        labels: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({ description: 'The new list of label IDs for the pull request' })
          .exactOptional(),
        milestone: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The new milestone ID for the pull request' })
          .exactOptional(),
        state: z
          .string()
          .meta({ description: 'The new state for the pull request' })
          .exactOptional(),
        title: z
          .string()
          .meta({ description: 'The new title for the pull request' })
          .exactOptional(),
        unset_due_date: z
          .boolean()
          .meta({ description: 'Whether to remove the current deadline' })
          .exactOptional(),
      }),
    )
    .output(PullRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsIndexDiffType: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        diffType: z.enum(['diff', 'patch']),
        binary: z.boolean().exactOptional(),
      }),
    )
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsIndexCommentsIdReplies: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        body: z.string().exactOptional(),
      }),
    )
    .output(PullReviewCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsIndexCommits: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        verification: z.boolean().exactOptional(),
        files: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(CommitSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsIndexFiles: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        'skip-to': z.string().exactOptional(),
        whitespace: z
          .enum(['ignore-all', 'ignore-change', 'ignore-eol', 'show-all'])
          .exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(ChangedFileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsIndexMerge: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsIndexMerge: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        delete_branch_after_merge: z.boolean().exactOptional(),
        do: z.enum([
          'merge',
          'rebase',
          'rebase-merge',
          'squash',
          'fast-forward-only',
          'manually-merged',
        ]),
        force_merge: z.boolean().exactOptional(),
        head_commit_id: z.string().exactOptional(),
        merge_commit_id: z.string().exactOptional(),
        merge_message_field: z.string().exactOptional(),
        merge_title_field: z.string().exactOptional(),
        merge_when_checks_succeed: z
          .boolean()
          .meta({
            description:
              'Merge once branch protection requirements like required status checks and approvals are met. Other checks are not awaited.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoPullsIndexMerge: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsIndexMergeQueue: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(MergeQueueEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsIndexMergeQueue: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        head_commit_id: z
          .string()
          .meta({ description: 'Only add the pull request if its head is still this commit' })
          .exactOptional(),
        jump: z
          .boolean()
          .meta({
            description:
              'Put the pull request at the front of the queue, even if already queued, requires repository admin',
          })
          .exactOptional(),
      }),
    )
    .output(MergeQueueEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoPullsIndexMergeQueue: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsIndexRequestedReviewers: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        reviewers: z.array(z.string()).exactOptional(),
        team_reviewers: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.array(PullReviewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoPullsIndexRequestedReviewers: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        reviewers: z.array(z.string()).exactOptional(),
        team_reviewers: z.array(z.string()).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsIndexReviews: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(PullReviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsIndexReviews: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        body: z.string().exactOptional(),
        comments: z.array(CreatePullReviewCommentSchema).exactOptional(),
        commit_id: z.string().exactOptional(),
        event: ReviewStateTypeSchema.exactOptional(),
      }),
    )
    .output(PullReviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsIndexReviewsId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(PullReviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoPullsIndexReviewsId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        body: z.string(),
      }),
    )
    .output(PullReviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsIndexReviewsId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        body: z.string().exactOptional(),
        event: ReviewStateTypeSchema.exactOptional(),
      }),
    )
    .output(PullReviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoPullsIndexReviewsId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsIndexReviewsIdComments: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.array(PullReviewCommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsIndexReviewsIdDismissals: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        message: z.string().exactOptional(),
        priors: z.boolean().exactOptional(),
      }),
    )
    .output(PullReviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsIndexReviewsIdUndismissals: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(PullReviewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsIndexUpdate: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        index: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        style: z.enum(['merge', 'rebase']).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPushMirrors: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(PushMirrorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPushMirrors: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        interval: z
          .string()
          .meta({ description: 'The sync interval for automatic updates' })
          .exactOptional(),
        remote_address: z
          .string()
          .meta({ description: 'The remote repository URL to push to' })
          .exactOptional(),
        remote_password: z
          .string()
          .meta({ description: 'The password for authentication with the remote repository' })
          .exactOptional(),
        remote_username: z
          .string()
          .meta({ description: 'The username for authentication with the remote repository' })
          .exactOptional(),
        sync_on_commit: z
          .boolean()
          .meta({ description: 'Whether to sync on every commit' })
          .exactOptional(),
      }),
    )
    .output(PushMirrorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPushMirrorsSync: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPushMirrorsName: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), name: z.string() }))
    .output(PushMirrorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoPushMirrorsName: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoRawFilepath: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        filepath: z.string(),
        ref: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoReleases: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        draft: z.boolean().exactOptional(),
        'pre-release': z.boolean().exactOptional(),
        tag_filter: z.string().exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(ReleaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoReleases: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        body: z.string().meta({ description: 'The release notes or description' }).exactOptional(),
        draft: z
          .boolean()
          .meta({ description: 'Whether to create the release as a draft' })
          .exactOptional(),
        make_latest: MakeLatestSchema.meta({
          description:
            '"true" sets the release as the latest, "false" keeps the current latest, "legacy" returns to the newest stable release by date. If omitted, a newly published release becomes the latest only if it is the newest by date',
        }).exactOptional(),
        name: z.string().meta({ description: 'The display title of the release' }).exactOptional(),
        prerelease: z
          .boolean()
          .meta({ description: 'Whether to mark the release as a prerelease' })
          .exactOptional(),
        tag_message: z
          .string()
          .meta({ description: 'The message for the git tag' })
          .exactOptional(),
        tag_name: z.string(),
        target_commitish: z
          .string()
          .meta({ description: 'The target commitish for the release' })
          .exactOptional(),
      }),
    )
    .output(ReleaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoReleasesLatest: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string() }))
    .output(ReleaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoReleasesTagsTag: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), tag: z.string() }))
    .output(ReleaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoReleasesTagsTag: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), tag: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoReleasesId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ReleaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoReleasesId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoReleasesId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        body: z
          .string()
          .meta({ description: 'The new release notes or description' })
          .exactOptional(),
        draft: z
          .boolean()
          .meta({ description: 'Whether to change the draft status' })
          .exactOptional(),
        make_latest: MakeLatestSchema.meta({
          description:
            '"true" sets the release as the latest, "false" keeps the current latest, "legacy" returns to the newest stable release by date. If omitted, a newly published release becomes the latest only if it is the newest by date',
        }).exactOptional(),
        name: z
          .string()
          .meta({ description: 'The new display title of the release' })
          .exactOptional(),
        prerelease: z
          .boolean()
          .meta({ description: 'Whether to change the prerelease status' })
          .exactOptional(),
        tag_name: z.string().meta({ description: 'The new name of the git tag' }).exactOptional(),
        target_commitish: z
          .string()
          .meta({ description: 'The new target commitish for the release' })
          .exactOptional(),
      }),
    )
    .output(ReleaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoReleasesIdAssets: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(z.array(AttachmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoReleasesIdAssets: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z.string().exactOptional(),
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoReleasesIdAssetsAttachmentId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        attachment_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(AttachmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoReleasesIdAssetsAttachmentId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        attachment_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoReleasesIdAssetsAttachmentId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        attachment_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z
          .string()
          .meta({ description: 'Name is the new filename for the attachment' })
          .exactOptional(),
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoReviewers: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string() }))
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoSigningKeyGpg: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoSigningKeyPub: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoStargazers: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoStatusesSha: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        sha: z.string(),
        sort: z
          .enum(['oldest', 'recentupdate', 'leastupdate', 'leastindex', 'highestindex'])
          .exactOptional(),
        state: z.enum(['pending', 'success', 'error', 'failure', 'warning']).exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(CommitStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoStatusesSha: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        sha: z.string(),
        context: z
          .string()
          .meta({ description: 'Context is the unique context identifier for the status' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Description provides a brief description of the status' })
          .exactOptional(),
        state: CommitStatusStateSchema.meta({
          description:
            'State represents the status state to set (pending, running, success, error, failure, warning, skipped)',
        }).exactOptional(),
        target_url: z
          .url()
          .meta({ description: 'TargetURL is the URL to link to for more details' })
          .exactOptional(),
      }),
    )
    .output(CommitStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoSubscribers: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoSubscription: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string() }))
    .output(WatchInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoSubscription: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string() }))
    .output(WatchInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoSubscription: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTagProtections: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string() }))
    .output(z.array(TagProtectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoTagProtections: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        name_pattern: z
          .string()
          .meta({ description: 'The pattern to match tag names for protection' })
          .exactOptional(),
        whitelist_teams: z
          .array(z.string())
          .meta({ description: 'List of team names allowed to create/delete protected tags' })
          .exactOptional(),
        whitelist_usernames: z
          .array(z.string())
          .meta({ description: 'List of usernames allowed to create/delete protected tags' })
          .exactOptional(),
      }),
    )
    .output(TagProtectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTagProtectionsId: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), id: z.int() }))
    .output(TagProtectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoTagProtectionsId: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoTagProtectionsId: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        id: z.int(),
        name_pattern: z
          .string()
          .meta({ description: 'The pattern to match tag names for protection' })
          .exactOptional(),
        whitelist_teams: z
          .array(z.string())
          .meta({ description: 'List of team names allowed to create/delete protected tags' })
          .exactOptional(),
        whitelist_usernames: z
          .array(z.string())
          .meta({ description: 'List of usernames allowed to create/delete protected tags' })
          .exactOptional(),
      }),
    )
    .output(TagProtectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTags: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoTags: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        message: z
          .string()
          .meta({ description: 'The message to associate with the tag' })
          .exactOptional(),
        tag_name: z.string().meta({ description: 'The name of the tag to create' }),
        target: z
          .string()
          .meta({ description: 'The target commit SHA or branch name for the tag' })
          .exactOptional(),
      }),
    )
    .output(TagSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTagsTag: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), tag: z.string() }))
    .output(TagSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoTagsTag: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), tag: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTeams: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string() }))
    .output(z.array(TeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTeamsTeam: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), team: z.string() }))
    .output(TeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoTeamsTeam: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), team: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoTeamsTeam: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), team: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTimes: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        user: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(TrackedTimeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTimesUser: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), user: z.string() }))
    .output(z.array(TrackedTimeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTopics: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(TopicNameSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoTopics: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        topics: z.array(z.string()).meta({ description: 'list of topic names' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoTopicsTopic: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), topic: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoTopicsTopic: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), topic: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoTransfer: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        new_owner: z.string(),
        team_ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .meta({
            description:
              'ID of the team or teams to add to the repository. Teams can only be added to organization-owned repositories.',
          })
          .exactOptional(),
      }),
    )
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoTransferAccept: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string() }))
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoTransferReject: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string() }))
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoWikiNew: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        content_base64: z
          .string()
          .meta({ description: 'content must be base64 encoded' })
          .exactOptional(),
        message: z
          .string()
          .meta({ description: 'optional commit message summarizing the change' })
          .exactOptional(),
        title: z
          .string()
          .meta({ description: 'page title. leave empty to keep unchanged' })
          .exactOptional(),
      }),
    )
    .output(WikiPageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoWikiPagePageName: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), pageName: z.string() }))
    .output(WikiPageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoWikiPagePageName: t.procedure
    .input(z.object({ owner: z.string(), repo: z.string(), pageName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoWikiPagePageName: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        pageName: z.string(),
        content_base64: z
          .string()
          .meta({ description: 'content must be base64 encoded' })
          .exactOptional(),
        message: z
          .string()
          .meta({ description: 'optional commit message summarizing the change' })
          .exactOptional(),
        title: z
          .string()
          .meta({ description: 'page title. leave empty to keep unchanged' })
          .exactOptional(),
      }),
    )
    .output(WikiPageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoWikiPages: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(WikiPageMetaDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoWikiRevisionsPageName: t.procedure
    .input(
      z.object({
        owner: z.string(),
        repo: z.string(),
        pageName: z.string(),
        page: z.int().exactOptional(),
      }),
    )
    .output(WikiCommitListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposTemplateOwnerTemplateRepoGenerate: t.procedure
    .input(
      z.object({
        template_owner: z.string(),
        template_repo: z.string(),
        avatar: z
          .boolean()
          .meta({ description: 'include avatar of the template repo' })
          .exactOptional(),
        default_branch: z
          .string()
          .meta({ description: 'Default branch of the new repository' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Description of the repository to create' })
          .exactOptional(),
        git_content: z
          .boolean()
          .meta({ description: 'include git content of default branch in template repo' })
          .exactOptional(),
        git_hooks: z
          .boolean()
          .meta({ description: 'include git hooks in template repo' })
          .exactOptional(),
        labels: z
          .boolean()
          .meta({ description: 'include labels in template repo' })
          .exactOptional(),
        name: z.string(),
        owner: z
          .string()
          .meta({
            description:
              "the organization's name or individual user's name who will own the new repository",
          }),
        private: z
          .boolean()
          .meta({ description: 'Whether the repository is private' })
          .exactOptional(),
        protected_branch: z
          .boolean()
          .meta({ description: 'include protected branches in template repo' })
          .exactOptional(),
        topics: z
          .boolean()
          .meta({ description: 'include topics in template repo' })
          .exactOptional(),
        webhooks: z
          .boolean()
          .meta({ description: 'include webhooks in template repo' })
          .exactOptional(),
      }),
    )
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

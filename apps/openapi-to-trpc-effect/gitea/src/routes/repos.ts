import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.Literals(['open', 'closed', 'all']).pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          labels: Schema.optionalKey(Schema.String),
          milestones: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['issues', 'pulls'])),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          assigned: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          created: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          mentioned: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          review_requested: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          reviewed: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          owner: Schema.optionalKey(Schema.String),
          created_by: Schema.optionalKey(Schema.String),
          team: Schema.optionalKey(Schema.String),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(IssueSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposMigrate: t.procedure
    .input(Schema.toStandardSchemaV1(MigrateRepoOptionsSchema))
    .output(Schema.toStandardSchemaV1(RepositorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          topic: Schema.optionalKey(Schema.Boolean),
          includeDesc: Schema.optionalKey(Schema.Boolean),
          uid: Schema.optionalKey(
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
          priority_owner_id: Schema.optionalKey(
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
          team_id: Schema.optionalKey(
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
          starredBy: Schema.optionalKey(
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
          private: Schema.optionalKey(Schema.Boolean),
          is_private: Schema.optionalKey(Schema.Boolean),
          template: Schema.optionalKey(Schema.Boolean),
          archived: Schema.optionalKey(Schema.Boolean),
          mode: Schema.optionalKey(Schema.String),
          exclusive: Schema.optionalKey(Schema.Boolean),
          sort: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })))
    .output(Schema.toStandardSchemaV1(RepositorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          allow_fast_forward_only_merge: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'either `true` to allow fast-forward-only merging pull requests, or `false` to prevent fast-forward-only merging.',
            }),
          ),
          allow_manual_merge: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'either `true` to allow mark pr as merged manually, or `false` to prevent it.',
            }),
          ),
          allow_merge_commits: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'either `true` to allow merging pull requests with a merge commit, or `false` to prevent merging pull requests with merge commits.',
            }),
          ),
          allow_merge_update: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'either `true` to allow updating pull request branch by merge, or `false` to prevent it.',
            }),
          ),
          allow_rebase: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'either `true` to allow rebase-merging pull requests, or `false` to prevent rebase-merging.',
            }),
          ),
          allow_rebase_explicit: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'either `true` to allow rebase with explicit merge commits (--no-ff), or `false` to prevent rebase with explicit merge commits.',
            }),
          ),
          allow_rebase_update: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'either `true` to allow updating pull request branch by rebase, or `false` to prevent it.',
            }),
          ),
          allow_squash_merge: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'either `true` to allow squash-merging pull requests, or `false` to prevent squash-merging.',
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'set to `true` to archive this repository.' }),
          ),
          autodetect_manual_merge: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'either `true` to enable AutodetectManualMerge, or `false` to prevent it. Note: In some special cases, misjudgments can occur.',
            }),
          ),
          default_allow_maintainer_edit: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'set to `true` to allow edits from maintainers by default',
            }),
          ),
          default_branch: Schema.optionalKey(
            Schema.String.annotate({ description: 'sets the default branch for this repository.' }),
          ),
          default_delete_branch_after_merge: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'set to `true` to delete pr branch after merge by default',
            }),
          ),
          default_merge_style: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'set to a merge style to be used by this repository: "merge", "rebase", "rebase-merge", "squash", or "fast-forward-only".',
            }),
          ),
          default_update_style: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'set to an update style to be used by this repository: "merge" or "rebase".',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'a short description of the repository.' }),
          ),
          enable_prune: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'enable prune - remove obsolete remote-tracking references when mirroring',
            }),
          ),
          external_tracker: Schema.optionalKey(ExternalTrackerSchema),
          external_wiki: Schema.optionalKey(ExternalWikiSchema),
          has_actions: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'either `true` to enable actions unit, or `false` to disable them.',
            }),
          ),
          has_code: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'either `true` to enable code for this repository or `false` to disable it.',
            }),
          ),
          has_issues: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'either `true` to enable issues for this repository or `false` to disable them.',
            }),
          ),
          has_packages: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'either `true` to enable packages unit, or `false` to disable them.',
            }),
          ),
          has_projects: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'either `true` to enable project unit, or `false` to disable them.',
            }),
          ),
          has_pull_requests: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'either `true` to allow pull requests, or `false` to prevent pull request.',
            }),
          ),
          has_releases: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'either `true` to enable releases unit, or `false` to disable them.',
            }),
          ),
          has_wiki: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'either `true` to enable the wiki for this repository or `false` to disable it.',
            }),
          ),
          ignore_whitespace_conflicts: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'either `true` to ignore whitespace for conflicts, or `false` to not ignore whitespace.',
            }),
          ),
          internal_tracker: Schema.optionalKey(InternalTrackerSchema),
          mirror_interval: Schema.optionalKey(
            Schema.String.annotate({
              description: 'set to a string like `8h30m0s` to set the mirror interval time',
            }),
          ),
          mirror_password: Schema.optionalKey(
            Schema.String.annotate({
              description: 'authentication password for the remote repository (mirrors)',
            }),
          ),
          mirror_token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'authentication token for the remote repository (mirrors)',
            }),
          ),
          mirror_username: Schema.optionalKey(
            Schema.String.annotate({
              description: 'authentication username for the remote repository (mirrors)',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'name of the repository' }),
          ),
          private: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'either `true` to make the repository private or `false` to make it public.\nNote: you will get a 422 error if the organization restricts changing repository visibility to organization\nowners and a non-owner tries to change the value of private.',
            }),
          ),
          projects_mode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '`repo` to only allow repo-level projects, `owner` to only allow owner projects, `all` to allow both.',
            }),
          ),
          pull_requests_creation_restriction: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'who is allowed to create pull requests: "reader" (default, any user with read access), "member" (must be a collaborator with read access) or "writer" (must be a collaborator with write access).',
            }),
          ),
          squash_merge_commit_message: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'set the default squash merge commit message body: "PR_BODY", "COMMIT_MESSAGES", or "BLANK".',
            }),
          ),
          template: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'either `true` to make this repository a template or `false` to make it a normal repository',
            }),
          ),
          website: Schema.optionalKey(
            Schema.String.annotate({
              description: 'a URL with more information about the repository.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RepositorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsArtifacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionArtifactsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsArtifactsArtifactId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, artifact_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionArtifactSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoActionsArtifactsArtifactId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, artifact_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsArtifactsArtifactIdZip: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, artifact_id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          status: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionWorkflowJobsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsJobsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, job_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionWorkflowJobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsJobsJobIdLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          job_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRunners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          disabled: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionRunnersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsRunnersRegistrationToken: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRunnersRunnerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, runner_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionRunnerSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoActionsRunnersRunnerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, runner_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoActionsRunnersRunnerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          runner_id: Schema.String,
          disabled: Schema.Boolean,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionRunnerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          event: Schema.optionalKey(Schema.String),
          branch: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          actor: Schema.optionalKey(Schema.String),
          head_sha: Schema.optionalKey(Schema.String),
          exclude_pull_requests: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionWorkflowRunsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRunsRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          run: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionWorkflowRunSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoActionsRunsRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          run: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsRunsRunApprove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          run: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionWorkflowRunSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRunsRunArtifacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          run: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionArtifactsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRunsRunAttemptsAttempt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          run: Schema.Number.check(Schema.isInt()),
          attempt: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionWorkflowRunSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRunsRunAttemptsAttemptJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          run: Schema.Number.check(Schema.isInt()),
          attempt: Schema.Number.check(Schema.isInt()),
          status: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionWorkflowJobsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsRunsRunCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          run: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionWorkflowRunSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsRunsRunForceCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          run: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionWorkflowRunSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRunsRunJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          run: Schema.Number.check(Schema.isInt()),
          status: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          sort: Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionWorkflowJobsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsRunsRunJobsJobIdRerun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          run: Schema.Number.check(Schema.isInt()),
          job_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionWorkflowJobSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsRunsRunLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          run: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsRunsRunRerun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          run: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionWorkflowRunSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsRunsRunRerunFailedJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          run: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsSecrets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SecretSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoActionsSecretsSecretname: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          secretname: Schema.String,
          data: Schema.String.annotate({ description: 'Data of the secret to update' }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the secret to update' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoActionsSecretsSecretname: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, secretname: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionTaskResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsVariables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ActionVariableSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsVariablesVariablename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, variablename: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionVariableSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoActionsVariablesVariablename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          variablename: Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the variable to update' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "New name for the variable. If the field is empty, the variable name won't be updated.",
            }),
          ),
          value: Schema.String.annotate({ description: 'Value of the variable to update' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsVariablesVariablename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          variablename: Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the variable to create' }),
          ),
          value: Schema.String.annotate({ description: 'Value of the variable to create' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoActionsVariablesVariablename: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, variablename: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionVariableSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsWorkflows: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })))
    .output(Schema.toStandardSchemaV1(ActionWorkflowResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsWorkflowsWorkflowId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, workflow_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionWorkflowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoActionsWorkflowsWorkflowIdDisable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, workflow_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoActionsWorkflowsWorkflowIdDispatches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          workflow_id: Schema.String,
          return_run_details: Schema.optionalKey(Schema.Boolean),
          scoped_workflow_source_repo_id: Schema.optionalKey(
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
          inputs: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          ref: Schema.String.annotate({ jsonSchemaExamples: ['refs/heads/main'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RunDetailsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoActionsWorkflowsWorkflowIdEnable: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, workflow_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActionsWorkflowsWorkflowIdRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          workflow_id: Schema.String,
          event: Schema.optionalKey(Schema.String),
          branch: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          actor: Schema.optionalKey(Schema.String),
          head_sha: Schema.optionalKey(Schema.String),
          exclude_pull_requests: Schema.optionalKey(Schema.Boolean),
          scoped_workflow_source_repo_id: Schema.optionalKey(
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
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionWorkflowRunsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoActivitiesFeeds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ActivitySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoArchiveArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          archive: Schema.String,
          path: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoAssignees: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoAssigneesAssignee: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, assignee: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoAvatar: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          image: Schema.optionalKey(
            Schema.String.annotate({ description: 'image must be base64 encoded' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoAvatar: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoBranchProtections: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(BranchProtectionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoBranchProtections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          approvals_whitelist_teams: Schema.optionalKey(Schema.Array(Schema.String)),
          approvals_whitelist_username: Schema.optionalKey(Schema.Array(Schema.String)),
          block_admin_merge_override: Schema.optionalKey(Schema.Boolean),
          block_on_codeowner_reviews: Schema.optionalKey(Schema.Boolean),
          block_on_official_review_requests: Schema.optionalKey(Schema.Boolean),
          block_on_outdated_branch: Schema.optionalKey(Schema.Boolean),
          block_on_rejected_reviews: Schema.optionalKey(Schema.Boolean),
          branch_name: Schema.optionalKey(Schema.String),
          bypass_allowlist_teams: Schema.optionalKey(Schema.Array(Schema.String)),
          bypass_allowlist_usernames: Schema.optionalKey(Schema.Array(Schema.String)),
          deletion_allowlist_teams: Schema.optionalKey(Schema.Array(Schema.String)),
          deletion_allowlist_usernames: Schema.optionalKey(Schema.Array(Schema.String)),
          dismiss_stale_approvals: Schema.optionalKey(Schema.Boolean),
          enable_approvals_whitelist: Schema.optionalKey(Schema.Boolean),
          enable_bypass_allowlist: Schema.optionalKey(Schema.Boolean),
          enable_deletion: Schema.optionalKey(Schema.Boolean),
          enable_deletion_allowlist: Schema.optionalKey(Schema.Boolean),
          enable_force_push: Schema.optionalKey(Schema.Boolean),
          enable_force_push_allowlist: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'EnableForcePushAllowlist only takes effect when enable_force_push is true',
            }),
          ),
          enable_merge_whitelist: Schema.optionalKey(Schema.Boolean),
          enable_push: Schema.optionalKey(Schema.Boolean),
          enable_push_whitelist: Schema.optionalKey(Schema.Boolean),
          enable_status_check: Schema.optionalKey(Schema.Boolean),
          force_push_allowlist_deploy_keys: Schema.optionalKey(Schema.Boolean),
          force_push_allowlist_teams: Schema.optionalKey(Schema.Array(Schema.String)),
          force_push_allowlist_usernames: Schema.optionalKey(Schema.Array(Schema.String)),
          ignore_stale_approvals: Schema.optionalKey(Schema.Boolean),
          merge_queue: Schema.optionalKey(BranchProtectionMergeQueueOptionSchema),
          merge_whitelist_teams: Schema.optionalKey(Schema.Array(Schema.String)),
          merge_whitelist_usernames: Schema.optionalKey(Schema.Array(Schema.String)),
          priority: Schema.optionalKey(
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
          protected_file_patterns: Schema.optionalKey(Schema.String),
          push_whitelist_deploy_keys: Schema.optionalKey(Schema.Boolean),
          push_whitelist_teams: Schema.optionalKey(Schema.Array(Schema.String)),
          push_whitelist_usernames: Schema.optionalKey(Schema.Array(Schema.String)),
          require_merge_queue: Schema.optionalKey(Schema.Boolean),
          require_signed_commits: Schema.optionalKey(Schema.Boolean),
          required_approvals: Schema.optionalKey(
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
          rule_name: Schema.optionalKey(Schema.String),
          status_check_contexts: Schema.optionalKey(Schema.Array(Schema.String)),
          unprotected_file_patterns: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BranchProtectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoBranchProtectionsPriority: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          ids: Schema.optionalKey(
            Schema.Array(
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
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoBranchProtectionsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BranchProtectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoBranchProtectionsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, name: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoBranchProtectionsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          name: Schema.String,
          approvals_whitelist_teams: Schema.optionalKey(Schema.Array(Schema.String)),
          approvals_whitelist_username: Schema.optionalKey(Schema.Array(Schema.String)),
          block_admin_merge_override: Schema.optionalKey(Schema.Boolean),
          block_on_codeowner_reviews: Schema.optionalKey(Schema.Boolean),
          block_on_official_review_requests: Schema.optionalKey(Schema.Boolean),
          block_on_outdated_branch: Schema.optionalKey(Schema.Boolean),
          block_on_rejected_reviews: Schema.optionalKey(Schema.Boolean),
          bypass_allowlist_teams: Schema.optionalKey(Schema.Array(Schema.String)),
          bypass_allowlist_usernames: Schema.optionalKey(Schema.Array(Schema.String)),
          deletion_allowlist_teams: Schema.optionalKey(Schema.Array(Schema.String)),
          deletion_allowlist_usernames: Schema.optionalKey(Schema.Array(Schema.String)),
          dismiss_stale_approvals: Schema.optionalKey(Schema.Boolean),
          enable_approvals_whitelist: Schema.optionalKey(Schema.Boolean),
          enable_bypass_allowlist: Schema.optionalKey(Schema.Boolean),
          enable_deletion: Schema.optionalKey(Schema.Boolean),
          enable_deletion_allowlist: Schema.optionalKey(Schema.Boolean),
          enable_force_push: Schema.optionalKey(Schema.Boolean),
          enable_force_push_allowlist: Schema.optionalKey(Schema.Boolean),
          enable_merge_whitelist: Schema.optionalKey(Schema.Boolean),
          enable_push: Schema.optionalKey(Schema.Boolean),
          enable_push_whitelist: Schema.optionalKey(Schema.Boolean),
          enable_status_check: Schema.optionalKey(Schema.Boolean),
          force_push_allowlist_deploy_keys: Schema.optionalKey(Schema.Boolean),
          force_push_allowlist_teams: Schema.optionalKey(Schema.Array(Schema.String)),
          force_push_allowlist_usernames: Schema.optionalKey(Schema.Array(Schema.String)),
          ignore_stale_approvals: Schema.optionalKey(Schema.Boolean),
          merge_queue: Schema.optionalKey(BranchProtectionMergeQueueOptionSchema),
          merge_whitelist_teams: Schema.optionalKey(Schema.Array(Schema.String)),
          merge_whitelist_usernames: Schema.optionalKey(Schema.Array(Schema.String)),
          priority: Schema.optionalKey(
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
          protected_file_patterns: Schema.optionalKey(Schema.String),
          push_whitelist_deploy_keys: Schema.optionalKey(Schema.Boolean),
          push_whitelist_teams: Schema.optionalKey(Schema.Array(Schema.String)),
          push_whitelist_usernames: Schema.optionalKey(Schema.Array(Schema.String)),
          require_merge_queue: Schema.optionalKey(Schema.Boolean),
          require_signed_commits: Schema.optionalKey(Schema.Boolean),
          required_approvals: Schema.optionalKey(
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
          status_check_contexts: Schema.optionalKey(Schema.Array(Schema.String)),
          unprotected_file_patterns: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BranchProtectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoBranches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          q: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BranchSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoBranches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          new_branch_name: Schema.String.annotate({ description: 'Name of the branch to create' }),
          old_branch_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the old branch to create from' }),
          ),
          old_ref_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the old branch/tag/commit to create from',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BranchSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoBranchesBranch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, branch: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BranchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoBranchesBranch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          branch: Schema.String,
          force: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Force update even if the change is not a fast-forward',
            }),
          ),
          new_commit_id: Schema.String.annotate({
            description: 'New commit SHA (or any ref) the branch should point to',
          }),
          old_commit_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Expected old commit SHA of the branch; if provided it must match the current tip',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoBranchesBranch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, branch: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoBranchesBranch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          branch: Schema.String,
          name: Schema.String.annotate({ description: 'New branch name' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCodeSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          q: Schema.String,
          ref: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CodeSearchResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCollaborators: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCollaboratorsCollaborator: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, collaborator: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoCollaboratorsCollaborator: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          collaborator: Schema.String,
          permission: Schema.optionalKey(
            RepoWritePermissionSchema.annotate({
              description: 'Permission level to grant the collaborator',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoCollaboratorsCollaborator: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, collaborator: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCollaboratorsCollaboratorPermission: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, collaborator: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RepoCollaboratorPermissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCommits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          sha: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          stat: Schema.optionalKey(Schema.Boolean),
          verification: Schema.optionalKey(Schema.Boolean),
          files: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          not: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CommitSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCommitsRefStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          ref: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CombinedStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCommitsRefStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          ref: Schema.String,
          sort: Schema.optionalKey(
            Schema.Literals([
              'oldest',
              'recentupdate',
              'leastupdate',
              'leastindex',
              'highestindex',
            ]),
          ),
          state: Schema.optionalKey(
            Schema.Literals(['pending', 'success', 'error', 'failure', 'warning']),
          ),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CommitStatusSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCommitsShaPull: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, sha: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PullRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoCompareBasehead: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          basehead: Schema.String,
          output: Schema.optionalKey(Schema.Literals(['diff', 'patch'])),
          verification: Schema.optionalKey(Schema.Boolean),
          files: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CompareSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoContents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          ref: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ContentsResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoContents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          author: Schema.optionalKey(IdentitySchema),
          branch: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
            }),
          ),
          committer: Schema.optionalKey(IdentitySchema),
          dates: Schema.optionalKey(CommitDateOptionsSchema),
          files: Schema.Array(ChangeFileOperationSchema).annotate({
            description: 'list of file operations',
          }),
          force_push: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'force_push (optional) will do a force-push if the new branch already exists',
            }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
            }),
          ),
          new_branch: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
            }),
          ),
          signoff: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FilesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoContentsExtFilepath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          filepath: Schema.String,
          ref: Schema.optionalKey(Schema.String),
          includes: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentsExtResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoContentsFilepath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          filepath: Schema.String,
          ref: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoContentsFilepath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          filepath: Schema.String,
          author: Schema.optionalKey(IdentitySchema),
          branch: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
            }),
          ),
          committer: Schema.optionalKey(IdentitySchema),
          content: Schema.String.annotate({ description: 'content must be base64 encoded' }),
          dates: Schema.optionalKey(CommitDateOptionsSchema),
          force_push: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'force_push (optional) will do a force-push if the new branch already exists',
            }),
          ),
          from_path: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'from_path (optional) is the path of the original file which will be moved/renamed to the path in the URL',
            }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
            }),
          ),
          new_branch: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
            }),
          ),
          sha: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'the blob ID (SHA) for the file that already exists to update, or leave it empty to create a new file',
            }),
          ),
          signoff: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoContentsFilepath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          filepath: Schema.String,
          author: Schema.optionalKey(IdentitySchema),
          branch: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
            }),
          ),
          committer: Schema.optionalKey(IdentitySchema),
          content: Schema.String.annotate({ description: 'content must be base64 encoded' }),
          dates: Schema.optionalKey(CommitDateOptionsSchema),
          force_push: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'force_push (optional) will do a force-push if the new branch already exists',
            }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
            }),
          ),
          new_branch: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
            }),
          ),
          signoff: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoContentsFilepath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          filepath: Schema.String,
          author: Schema.optionalKey(IdentitySchema),
          branch: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
            }),
          ),
          committer: Schema.optionalKey(IdentitySchema),
          dates: Schema.optionalKey(CommitDateOptionsSchema),
          force_push: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'force_push (optional) will do a force-push if the new branch already exists',
            }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
            }),
          ),
          new_branch: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
            }),
          ),
          sha: Schema.String.annotate({ description: 'the blob ID (SHA) for the file to delete' }),
          signoff: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoDiffpatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          author: Schema.optionalKey(IdentitySchema),
          branch: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'branch (optional) is the base branch for the changes. If not supplied, the default branch is used',
            }),
          ),
          committer: Schema.optionalKey(IdentitySchema),
          content: Schema.String,
          dates: Schema.optionalKey(CommitDateOptionsSchema),
          force_push: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'force_push (optional) will do a force-push if the new branch already exists',
            }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'message (optional) is the commit message of the changes. If not supplied, a default message will be used',
            }),
          ),
          new_branch: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'new_branch (optional) will make a new branch from base branch for the changes. If not supplied, the changes will be committed to the base branch',
            }),
          ),
          signoff: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Add a Signed-off-by trailer by the committer at the end of the commit log message.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoEditorconfigFilepath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          filepath: Schema.String,
          ref: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoFileContents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          ref: Schema.optionalKey(Schema.String),
          body: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ContentsResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoFileContents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          ref: Schema.optionalKey(Schema.String),
          files: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Files is the list of file paths to retrieve',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ContentsResponseSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoForks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RepositorySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoForks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'name of the forked repository' }),
          ),
          organization: Schema.optionalKey(
            Schema.String.annotate({
              description: 'organization name, if forking into an organization',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RepositorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoGitBlobsSha: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, sha: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GitBlobResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoGitCommitsSha: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          sha: Schema.String,
          stat: Schema.optionalKey(Schema.Boolean),
          verification: Schema.optionalKey(Schema.Boolean),
          files: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommitSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoGitCommitsShaDiffType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          sha: Schema.String,
          diffType: Schema.Literals(['diff', 'patch']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoGitNotesSha: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          sha: Schema.String,
          verification: Schema.optionalKey(Schema.Boolean),
          files: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NoteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoGitRefs: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ReferenceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoGitRefsRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, ref: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ReferenceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoGitTagsSha: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, sha: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnnotatedTagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoGitTreesSha: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          sha: Schema.String,
          recursive: Schema.optionalKey(Schema.Boolean),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GitTreeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoHooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(HookSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoHooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Whether the webhook should be active upon creation',
          }),
          authorization_header: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Authorization header to include in webhook requests',
            }),
          ),
          branch_filter: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Branch filter pattern to determine which branches trigger the webhook',
            }),
          ),
          config: CreateHookOptionConfigSchema,
          events: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of events that will trigger this webhook',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional human-readable name for the webhook' }),
          ),
          type: Schema.Literals([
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
          ]).annotate({ description: 'The type of the webhook to create' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoHooksGit: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(GitHookSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoHooksGitId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GitHookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoHooksGitId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoHooksGitId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.String,
          content: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Content is the new script content for the hook',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GitHookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoHooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
    .output(Schema.toStandardSchemaV1(HookSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoHooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
  patchReposOwnerRepoHooksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the webhook is active and will be triggered',
            }),
          ),
          authorization_header: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Authorization header to include in webhook requests, omitted keeps the current value unless the url changes',
            }),
          ),
          branch_filter: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Branch filter pattern to determine which branches trigger the webhook, omitted keeps the current value',
            }),
          ),
          config: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Configuration settings for the webhook',
            }),
          ),
          events: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of events that trigger this webhook, omitted or empty keeps the current events',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Optional human-readable name' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoHooksIdDeliveries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(HookDeliverySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoHooksIdDeliveriesUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
          uuid: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HookDeliverySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoHooksIdTests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
          ref: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssueConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })))
    .output(Schema.toStandardSchemaV1(IssueConfigSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssueConfigValidate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })))
    .output(Schema.toStandardSchemaV1(IssueConfigValidationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssueTemplates: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(IssueTemplateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          state: Schema.optionalKey(Schema.Literals(['closed', 'open', 'all'])),
          labels: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['issues', 'pulls'])),
          milestones: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_by: Schema.optionalKey(Schema.String),
          assigned_by: Schema.optionalKey(Schema.String),
          mentioned_by: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(IssueSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          assignee: Schema.optionalKey(
            Schema.String.annotate({ description: 'deprecated', jsonSchemaDeprecated: true }),
          ),
          assignees: Schema.optionalKey(Schema.Array(Schema.String)),
          body: Schema.optionalKey(Schema.String),
          closed: Schema.optionalKey(Schema.Boolean),
          due_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          labels: Schema.optionalKey(
            Schema.Array(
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
            ).annotate({ description: 'list of label ids' }),
          ),
          milestone: Schema.optionalKey(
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
              .annotate({ description: 'milestone id' }),
          ),
          projects: Schema.optionalKey(
            Schema.Array(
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
            ).annotate({ description: 'list of project ids' }),
          ),
          ref: Schema.optionalKey(Schema.String),
          title: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CommentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesCommentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
    .output(Schema.toStandardSchemaV1(CommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesCommentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
  patchReposOwnerRepoIssuesCommentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
          body: Schema.String.annotate({ description: 'Body is the updated comment text content' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesCommentsIdAssets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
    .output(Schema.toStandardSchemaV1(Schema.Array(AttachmentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesCommentsIdAssets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesCommentsIdAssetsAttachmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
          attachment_id: Schema.Union([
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
    .output(Schema.toStandardSchemaV1(AttachmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesCommentsIdAssetsAttachmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
          attachment_id: Schema.Union([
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
  patchReposOwnerRepoIssuesCommentsIdAssetsAttachmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
          attachment_id: Schema.Union([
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
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name is the new filename for the attachment' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesCommentsIdReactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
    .output(Schema.toStandardSchemaV1(Schema.Array(ReactionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesCommentsIdReactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
          content: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The reaction content (e.g., emoji or reaction type)',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReactionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesCommentsIdReactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
          content: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The reaction content (e.g., emoji or reaction type)',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesPinned: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(IssueSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
    .output(Schema.toStandardSchemaV1(IssueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
  patchReposOwnerRepoIssuesIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          assignee: Schema.optionalKey(
            Schema.String.annotate({ description: 'deprecated', jsonSchemaDeprecated: true }),
          ),
          assignees: Schema.optionalKey(Schema.Array(Schema.String)),
          body: Schema.optionalKey(Schema.String),
          content_version: Schema.optionalKey(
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
                  'The current version of the issue content to detect conflicts during editing',
              }),
          ),
          due_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Deadline is the updated due date for the issue, use null or empty string to remove the deadline',
            }),
          ),
          milestone: Schema.optionalKey(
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
          projects: Schema.optionalKey(
            Schema.Array(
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
            ).annotate({ description: 'list of project ids to set (replaces existing projects)' }),
          ),
          ref: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          title: Schema.optionalKey(Schema.String),
          unset_due_date: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexAssets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
    .output(Schema.toStandardSchemaV1(Schema.Array(AttachmentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexAssets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexAssetsAttachmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          attachment_id: Schema.Union([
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
    .output(Schema.toStandardSchemaV1(AttachmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexAssetsAttachmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          attachment_id: Schema.Union([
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
  patchReposOwnerRepoIssuesIndexAssetsAttachmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          attachment_id: Schema.Union([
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
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name is the new filename for the attachment' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexAssignees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          assignees: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexAssignees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          assignees: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexAssigneesAssignee: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          assignee: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexBlocks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(IssueSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexBlocks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, index: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexBlocks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, index: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CommentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          body: Schema.String.annotate({ description: 'Body is the comment text content' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexCommentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Number.check(Schema.isInt()),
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
  patchReposOwnerRepoIssuesIndexCommentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Number.check(Schema.isInt()),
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
          body: Schema.String.annotate({ description: 'Body is the updated comment text content' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexDeadline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          due_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Deadline is the updated due date for the issue or pull request, use null or empty string to remove the deadline',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueDeadlineSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexDependencies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(IssueSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexDependencies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, index: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexDependencies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, index: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IssueSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
    .output(Schema.toStandardSchemaV1(Schema.Array(LabelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoIssuesIndexLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          labels: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                'Labels can be a list of integers representing label IDs\nor a list of strings representing label names.\nIf a repository label and an organization label share a name,\nthe repository label is used.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LabelSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          labels: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                'Labels can be a list of integers representing label IDs\nor a list of strings representing label names.\nIf a repository label and an organization label share a name,\nthe repository label is used.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LabelSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
  deleteReposOwnerRepoIssuesIndexLabelsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
  putReposOwnerRepoIssuesIndexLock: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          lock_reason: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexLock: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
  postReposOwnerRepoIssuesIndexPin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
  deleteReposOwnerRepoIssuesIndexPin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
  patchReposOwnerRepoIssuesIndexPinPosition: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          position: Schema.Union([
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
  getReposOwnerRepoIssuesIndexReactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ReactionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexReactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          content: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The reaction content (e.g., emoji or reaction type)',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReactionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexReactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          content: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The reaction content (e.g., emoji or reaction type)',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexStopwatchDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
  postReposOwnerRepoIssuesIndexStopwatchStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
  postReposOwnerRepoIssuesIndexStopwatchStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
  getReposOwnerRepoIssuesIndexSubscriptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexSubscriptionsCheck: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
    .output(Schema.toStandardSchemaV1(WatchInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoIssuesIndexSubscriptionsUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          user: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexSubscriptionsUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          user: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexTimeline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TimelineCommentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoIssuesIndexTimes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          user: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TrackedTimeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoIssuesIndexTimes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          created: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          time: Schema.Union([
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
            .annotate({ description: 'time in seconds' }),
          user_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'username of the user who spent the time working on the issue (optional)',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TrackedTimeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoIssuesIndexTimes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
  deleteReposOwnerRepoIssuesIndexTimesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
  getReposOwnerRepoKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          key_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          fingerprint: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(DeployKeySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          key: Schema.String.annotate({ description: 'An armored SSH key to add' }),
          read_only: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Describe if the key has only read access or read/write',
            }),
          ),
          title: Schema.String.annotate({ description: 'Title of the key to add' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeployKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoKeysTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          read_only: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Describe if the token has only read access or read/write',
            }),
          ),
          title: Schema.String.annotate({ description: 'Title of the token to add' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeployKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoKeysId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
    .output(Schema.toStandardSchemaV1(DeployKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoKeysId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
  getReposOwnerRepoLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LabelSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          color: Schema.String.annotate({ jsonSchemaExamples: ['#00aabb'] }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: "Description provides additional context about the label's purpose",
            }),
          ),
          exclusive: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          is_archived: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          name: Schema.String.annotate({
            description: 'Name is the display name for the new label',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoLabelsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoLabelsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoLabelsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.String,
          color: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['#00aabb'] })),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: "Description provides additional context about the label's purpose",
            }),
          ),
          exclusive: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          is_archived: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name is the new display name for the label' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoLanguages: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoLicenses: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoMediaFilepath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          filepath: Schema.String,
          ref: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoMergeQueueBranch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          branch: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MergeQueueEntrySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoMergeQueueBranch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, branch: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoMergeUpstream: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          branch: Schema.optionalKey(Schema.String),
          ff_only: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MergeUpstreamResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoMilestones: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          state: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MilestoneSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoMilestones: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description provides details about the milestone',
            }),
          ),
          due_on: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Deadline is the due date for the milestone' }),
          ),
          state: Schema.optionalKey(
            StateTypeSchema.annotate({
              description: 'State indicates the initial state of the milestone',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'Title is the title of the new milestone' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MilestoneSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoMilestonesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MilestoneSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoMilestonesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoMilestonesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description provides updated details about the milestone',
            }),
          ),
          due_on: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Deadline is the due date for the milestone, use null or empty string to remove the deadline',
            }),
          ),
          state: Schema.optionalKey(
            StateTypeSchema.annotate({
              description: 'State indicates the updated state of the milestone',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'Title is the updated title of the milestone' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MilestoneSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoMirrorSync: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoNewPinAllowed: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })))
    .output(Schema.toStandardSchemaV1(NewIssuePinsAllowedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoNotifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          all: Schema.optionalKey(Schema.Boolean),
          'status-types': Schema.optionalKey(Schema.Array(Schema.String)),
          'subject-type': Schema.optionalKey(
            Schema.Array(Schema.Literals(['issue', 'pull', 'commit', 'repository'])),
          ),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NotificationThreadSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoNotifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          all: Schema.optionalKey(Schema.String),
          'status-types': Schema.optionalKey(Schema.Array(Schema.String)),
          'to-status': Schema.optionalKey(Schema.String),
          last_read_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(NotificationThreadSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoProjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          state: Schema.Literals(['open', 'closed', 'all']).pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProjectSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoProjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          card_type: Schema.optionalKey(
            Schema.String.annotate({ description: 'Card type: "text_only" or "images_and_text"' }),
          ),
          description: Schema.optionalKey(Schema.String),
          template_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Template type: "none", "basic_kanban" or "bug_triage"',
            }),
          ),
          title: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoProjectsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
    .output(Schema.toStandardSchemaV1(ProjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoProjectsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
  patchReposOwnerRepoProjectsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
          card_type: Schema.optionalKey(
            Schema.String.annotate({ description: 'Card type: "text_only" or "images_and_text"' }),
          ),
          description: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(StateTypeSchema),
          title: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoProjectsIdColumns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProjectColumnSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoProjectsIdColumns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
          color: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Column color in 6-digit hex format, e.g. #FF0000',
            }),
          ),
          title: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectColumnSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoProjectsIdColumnsMove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
          column_ids: Schema.Array(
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
          ).annotate({
            description: 'Every column ID of the project, in the desired left-to-right order',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoProjectsIdColumnsColumnId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
          column_id: Schema.Union([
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
    .output(Schema.toStandardSchemaV1(ProjectColumnSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoProjectsIdColumnsColumnId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
          column_id: Schema.Union([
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
  patchReposOwnerRepoProjectsIdColumnsColumnId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
          column_id: Schema.Union([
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
          color: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Column color in 6-digit hex format, e.g. #FF0000',
            }),
          ),
          sorting: Schema.optionalKey(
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
                description: 'Position of the column within the project, between -128 and 127',
              }),
          ),
          title: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectColumnSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoProjectsIdColumnsColumnIdDefault: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
          column_id: Schema.Union([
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
  getReposOwnerRepoProjectsIdColumnsColumnIdIssues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
          column_id: Schema.Union([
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
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(IssueSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoProjectsIdColumnsColumnIdIssuesIssueId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
          column_id: Schema.Union([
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
          issue_id: Schema.Union([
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
  deleteReposOwnerRepoProjectsIdColumnsColumnIdIssuesIssueId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
          column_id: Schema.Union([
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
          issue_id: Schema.Union([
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
  postReposOwnerRepoProjectsIdIssuesIssueIdMove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
          issue_id: Schema.Union([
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
          column_id: Schema.Union([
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
            .annotate({ description: 'Target column to move the issue into' }),
          sorting: Schema.optionalKey(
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
                  'Position within the column, ascending. Omit to append. Negative values sort above\nthe rest, equal values are ordered newest first.',
              }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoProjectsIdWorkflows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProjectWorkflowSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoProjectsIdWorkflows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
          actions: Schema.optionalKey(ProjectWorkflowActionsSchema),
          enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'defaults to true' })),
          event: Schema.String,
          filters: Schema.optionalKey(ProjectWorkflowFiltersSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectWorkflowSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoProjectsIdWorkflowsWorkflowId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
          workflow_id: Schema.Union([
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
    .output(Schema.toStandardSchemaV1(ProjectWorkflowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoProjectsIdWorkflowsWorkflowId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
          workflow_id: Schema.Union([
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
  patchReposOwnerRepoProjectsIdWorkflowsWorkflowId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
          workflow_id: Schema.Union([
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
          actions: Schema.optionalKey(ProjectWorkflowActionsSchema),
          enabled: Schema.optionalKey(Schema.Boolean),
          filters: Schema.optionalKey(ProjectWorkflowFiltersSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectWorkflowSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPulls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          base_branch: Schema.optionalKey(Schema.String),
          state: Schema.Literals(['open', 'closed', 'all']).pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          sort: Schema.optionalKey(
            Schema.Literals([
              'oldest',
              'recentupdate',
              'recentclose',
              'leastupdate',
              'mostcomment',
              'leastcomment',
              'priority',
            ]),
          ),
          milestone: Schema.optionalKey(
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
          labels: Schema.optionalKey(
            Schema.Array(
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
          poster: Schema.optionalKey(Schema.String),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PullRequestSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPulls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          allow_maintainer_edit: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether maintainers can edit the pull request',
            }),
          ),
          assignee: Schema.optionalKey(
            Schema.String.annotate({ description: 'The primary assignee username' }),
          ),
          assignees: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'The list of assignee usernames' }),
          ),
          base: Schema.optionalKey(
            Schema.String.annotate({ description: 'The base branch for the pull request' }),
          ),
          body: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description body of the pull request' }),
          ),
          due_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          head: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The head branch for the pull request, it could be a branch name on the base repository or\na form like `<username>:<branch>` which refers to the user's fork repository's branch.",
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Array(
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
            ).annotate({ description: 'The list of label IDs to assign to the pull request' }),
          ),
          milestone: Schema.optionalKey(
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
              .annotate({ description: 'The milestone ID to assign to the pull request' }),
          ),
          reviewers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'The list of reviewer usernames' }),
          ),
          team_reviewers: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The list of team reviewer names',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'The title of the pull request' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PullRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsCommentsIdResolve: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
  postReposOwnerRepoPullsCommentsIdUnresolve: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
  getReposOwnerRepoPullsPinned: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(PullRequestSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsBaseHead: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          base: Schema.String,
          head: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PullRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
    .output(Schema.toStandardSchemaV1(PullRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoPullsIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          allow_maintainer_edit: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether to allow maintainer edits' }),
          ),
          assignee: Schema.optionalKey(
            Schema.String.annotate({ description: 'The new primary assignee username' }),
          ),
          assignees: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The new list of assignee usernames',
            }),
          ),
          base: Schema.optionalKey(
            Schema.String.annotate({ description: 'The new base branch for the pull request' }),
          ),
          body: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The new description body for the pull request',
            }),
          ),
          content_version: Schema.optionalKey(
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
                  'The current version of the pull request content to detect conflicts during editing',
              }),
          ),
          due_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Deadline is the updated due date for the pull request, use null or empty string to remove the deadline',
            }),
          ),
          labels: Schema.optionalKey(
            Schema.Array(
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
            ).annotate({ description: 'The new list of label IDs for the pull request' }),
          ),
          milestone: Schema.optionalKey(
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
              .annotate({ description: 'The new milestone ID for the pull request' }),
          ),
          state: Schema.optionalKey(
            Schema.String.annotate({ description: 'The new state for the pull request' }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'The new title for the pull request' }),
          ),
          unset_due_date: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether to remove the current deadline' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PullRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsIndexDiffType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          diffType: Schema.Literals(['diff', 'patch']),
          binary: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsIndexCommentsIdReplies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          body: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PullReviewCommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsIndexCommits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          verification: Schema.optionalKey(Schema.Boolean),
          files: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CommitSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsIndexFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          'skip-to': Schema.optionalKey(Schema.String),
          whitespace: Schema.optionalKey(
            Schema.Literals(['ignore-all', 'ignore-change', 'ignore-eol', 'show-all']),
          ),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ChangedFileSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsIndexMerge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
  postReposOwnerRepoPullsIndexMerge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          delete_branch_after_merge: Schema.optionalKey(Schema.Boolean),
          do: Schema.Literals([
            'merge',
            'rebase',
            'rebase-merge',
            'squash',
            'fast-forward-only',
            'manually-merged',
          ]),
          force_merge: Schema.optionalKey(Schema.Boolean),
          head_commit_id: Schema.optionalKey(Schema.String),
          merge_commit_id: Schema.optionalKey(Schema.String),
          merge_message_field: Schema.optionalKey(Schema.String),
          merge_title_field: Schema.optionalKey(Schema.String),
          merge_when_checks_succeed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Merge once branch protection requirements like required status checks and approvals are met. Other checks are not awaited.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoPullsIndexMerge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
  getReposOwnerRepoPullsIndexMergeQueue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
    .output(Schema.toStandardSchemaV1(MergeQueueEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsIndexMergeQueue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          head_commit_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Only add the pull request if its head is still this commit',
            }),
          ),
          jump: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Put the pull request at the front of the queue, even if already queued, requires repository admin',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MergeQueueEntrySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoPullsIndexMergeQueue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
  postReposOwnerRepoPullsIndexRequestedReviewers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          reviewers: Schema.optionalKey(Schema.Array(Schema.String)),
          team_reviewers: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PullReviewSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoPullsIndexRequestedReviewers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          reviewers: Schema.optionalKey(Schema.Array(Schema.String)),
          team_reviewers: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsIndexReviews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PullReviewSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsIndexReviews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          body: Schema.optionalKey(Schema.String),
          comments: Schema.optionalKey(Schema.Array(CreatePullReviewCommentSchema)),
          commit_id: Schema.optionalKey(Schema.String),
          event: Schema.optionalKey(ReviewStateTypeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PullReviewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPullsIndexReviewsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
    .output(Schema.toStandardSchemaV1(PullReviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoPullsIndexReviewsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PullReviewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsIndexReviewsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          body: Schema.optionalKey(Schema.String),
          event: Schema.optionalKey(ReviewStateTypeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PullReviewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoPullsIndexReviewsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
  getReposOwnerRepoPullsIndexReviewsIdComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
    .output(Schema.toStandardSchemaV1(Schema.Array(PullReviewCommentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsIndexReviewsIdDismissals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          message: Schema.optionalKey(Schema.String),
          priors: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PullReviewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsIndexReviewsIdUndismissals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
    .output(Schema.toStandardSchemaV1(PullReviewSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPullsIndexUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          index: Schema.Union([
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
          style: Schema.optionalKey(Schema.Literals(['merge', 'rebase'])),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPushMirrors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(PushMirrorSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPushMirrors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          interval: Schema.optionalKey(
            Schema.String.annotate({ description: 'The sync interval for automatic updates' }),
          ),
          remote_address: Schema.optionalKey(
            Schema.String.annotate({ description: 'The remote repository URL to push to' }),
          ),
          remote_password: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The password for authentication with the remote repository',
            }),
          ),
          remote_username: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The username for authentication with the remote repository',
            }),
          ),
          sync_on_commit: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether to sync on every commit' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PushMirrorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoPushMirrorsSync: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoPushMirrorsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, name: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PushMirrorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoPushMirrorsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, name: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoRawFilepath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          filepath: Schema.String,
          ref: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoReleases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          draft: Schema.optionalKey(Schema.Boolean),
          'pre-release': Schema.optionalKey(Schema.Boolean),
          tag_filter: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ReleaseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoReleases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          body: Schema.optionalKey(
            Schema.String.annotate({ description: 'The release notes or description' }),
          ),
          draft: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether to create the release as a draft' }),
          ),
          make_latest: Schema.optionalKey(
            MakeLatestSchema.annotate({
              description:
                '"true" sets the release as the latest, "false" keeps the current latest, "legacy" returns to the newest stable release by date. If omitted, a newly published release becomes the latest only if it is the newest by date',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The display title of the release' }),
          ),
          prerelease: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether to mark the release as a prerelease' }),
          ),
          tag_message: Schema.optionalKey(
            Schema.String.annotate({ description: 'The message for the git tag' }),
          ),
          tag_name: Schema.String,
          target_commitish: Schema.optionalKey(
            Schema.String.annotate({ description: 'The target commitish for the release' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReleaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoReleasesLatest: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })))
    .output(Schema.toStandardSchemaV1(ReleaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoReleasesTagsTag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, tag: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReleaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoReleasesTagsTag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, tag: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoReleasesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
    .output(Schema.toStandardSchemaV1(ReleaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoReleasesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
  patchReposOwnerRepoReleasesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
          body: Schema.optionalKey(
            Schema.String.annotate({ description: 'The new release notes or description' }),
          ),
          draft: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether to change the draft status' }),
          ),
          make_latest: Schema.optionalKey(
            MakeLatestSchema.annotate({
              description:
                '"true" sets the release as the latest, "false" keeps the current latest, "legacy" returns to the newest stable release by date. If omitted, a newly published release becomes the latest only if it is the newest by date',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The new display title of the release' }),
          ),
          prerelease: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether to change the prerelease status' }),
          ),
          tag_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The new name of the git tag' }),
          ),
          target_commitish: Schema.optionalKey(
            Schema.String.annotate({ description: 'The new target commitish for the release' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReleaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoReleasesIdAssets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
    .output(Schema.toStandardSchemaV1(Schema.Array(AttachmentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoReleasesIdAssets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoReleasesIdAssetsAttachmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
          attachment_id: Schema.Union([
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
    .output(Schema.toStandardSchemaV1(AttachmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoReleasesIdAssetsAttachmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
          attachment_id: Schema.Union([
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
  patchReposOwnerRepoReleasesIdAssetsAttachmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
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
          attachment_id: Schema.Union([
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
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name is the new filename for the attachment' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoReviewers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoSigningKeyGpg: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoSigningKeyPub: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoStargazers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoStatusesSha: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          sha: Schema.String,
          sort: Schema.optionalKey(
            Schema.Literals([
              'oldest',
              'recentupdate',
              'leastupdate',
              'leastindex',
              'highestindex',
            ]),
          ),
          state: Schema.optionalKey(
            Schema.Literals(['pending', 'success', 'error', 'failure', 'warning']),
          ),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CommitStatusSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoStatusesSha: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          sha: Schema.String,
          context: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Context is the unique context identifier for the status',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description provides a brief description of the status',
            }),
          ),
          state: Schema.optionalKey(
            CommitStatusStateSchema.annotate({
              description:
                'State represents the status state to set (pending, running, success, error, failure, warning, skipped)',
            }),
          ),
          target_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'TargetURL is the URL to link to for more details',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommitStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoSubscribers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UserSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoSubscription: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })))
    .output(Schema.toStandardSchemaV1(WatchInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoSubscription: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })))
    .output(Schema.toStandardSchemaV1(WatchInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoSubscription: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTagProtections: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(TagProtectionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoTagProtections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          name_pattern: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The pattern to match tag names for protection',
            }),
          ),
          whitelist_teams: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of team names allowed to create/delete protected tags',
            }),
          ),
          whitelist_usernames: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of usernames allowed to create/delete protected tags',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagProtectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTagProtectionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagProtectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoTagProtectionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoTagProtectionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          id: Schema.Number.check(Schema.isInt()),
          name_pattern: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The pattern to match tag names for protection',
            }),
          ),
          whitelist_teams: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of team names allowed to create/delete protected tags',
            }),
          ),
          whitelist_usernames: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of usernames allowed to create/delete protected tags',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagProtectionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TagSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          message: Schema.optionalKey(
            Schema.String.annotate({ description: 'The message to associate with the tag' }),
          ),
          tag_name: Schema.String.annotate({ description: 'The name of the tag to create' }),
          target: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The target commit SHA or branch name for the tag',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTagsTag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, tag: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoTagsTag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, tag: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTeams: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(TeamSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTeamsTeam: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, team: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoTeamsTeam: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, team: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoTeamsTeam: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, team: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTimes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          user: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TrackedTimeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTimesUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, user: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(TrackedTimeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoTopics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TopicNameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoTopics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          topics: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'list of topic names' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putReposOwnerRepoTopicsTopic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, topic: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoTopicsTopic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, topic: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoTransfer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          new_owner: Schema.String,
          team_ids: Schema.optionalKey(
            Schema.Array(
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
            ).annotate({
              description:
                'ID of the team or teams to add to the repository. Teams can only be added to organization-owned repositories.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RepositorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoTransferAccept: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })))
    .output(Schema.toStandardSchemaV1(RepositorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoTransferReject: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ owner: Schema.String, repo: Schema.String })))
    .output(Schema.toStandardSchemaV1(RepositorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposOwnerRepoWikiNew: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          content_base64: Schema.optionalKey(
            Schema.String.annotate({ description: 'content must be base64 encoded' }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({
              description: 'optional commit message summarizing the change',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'page title. leave empty to keep unchanged' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WikiPageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoWikiPagePageName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, pageName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WikiPageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteReposOwnerRepoWikiPagePageName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ owner: Schema.String, repo: Schema.String, pageName: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchReposOwnerRepoWikiPagePageName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          pageName: Schema.String,
          content_base64: Schema.optionalKey(
            Schema.String.annotate({ description: 'content must be base64 encoded' }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({
              description: 'optional commit message summarizing the change',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'page title. leave empty to keep unchanged' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WikiPageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoWikiPages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(WikiPageMetaDataSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReposOwnerRepoWikiRevisionsPageName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          repo: Schema.String,
          pageName: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WikiCommitListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postReposTemplateOwnerTemplateRepoGenerate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_owner: Schema.String,
          template_repo: Schema.String,
          avatar: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'include avatar of the template repo' }),
          ),
          default_branch: Schema.optionalKey(
            Schema.String.annotate({ description: 'Default branch of the new repository' }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the repository to create' }),
          ),
          git_content: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'include git content of default branch in template repo',
            }),
          ),
          git_hooks: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'include git hooks in template repo' }),
          ),
          labels: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'include labels in template repo' }),
          ),
          name: Schema.String,
          owner: Schema.String.annotate({
            description:
              "the organization's name or individual user's name who will own the new repository",
          }),
          private: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the repository is private' }),
          ),
          protected_branch: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'include protected branches in template repo' }),
          ),
          topics: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'include topics in template repo' }),
          ),
          webhooks: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'include webhooks in template repo' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RepositorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const getReposIssuesSearch = os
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
      'mentioned?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .output(type(IssueSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposMigrate = os
  .route({
    method: 'POST',
    path: '/repos/migrate',
    tags: ['repository'],
    summary: 'Migrate a remote git repository',
    successStatus: 201,
    successDescription: 'Repository',
  })
  .input(MigrateRepoOptionsSchema)
  .output(RepositorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposSearch = os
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
      'is_private?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'template?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'mode?': type('string'),
      'exclusive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .output(SearchResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepo = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}',
    tags: ['repository'],
    summary: 'Get a repository',
    successDescription: 'Repository',
  })
  .input(type({ owner: type('string'), repo: type('string') }))
  .output(RepositorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepo = os
  .route({
    method: 'DELETE',
    path: '/repos/{owner}/{repo}',
    tags: ['repository'],
    summary: 'Delete a repository',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(type({ owner: type('string'), repo: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReposOwnerRepo = os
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
  .output(RepositorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoActionsArtifacts = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/actions/artifacts',
    tags: ['repository'],
    summary: 'Lists all artifacts for a repository',
    successDescription: 'ArtifactsList',
  })
  .input(type({ owner: type('string'), repo: type('string'), 'name?': type('string') }))
  .output(ActionArtifactsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoActionsArtifactsArtifactId = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/actions/artifacts/{artifact_id}',
    tags: ['repository'],
    summary: 'Gets a specific artifact for a workflow run',
    successDescription: 'Artifact',
  })
  .input(type({ owner: type('string'), repo: type('string'), artifact_id: type('string') }))
  .output(ActionArtifactSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoActionsArtifactsArtifactId = os
  .route({
    method: 'DELETE',
    path: '/repos/{owner}/{repo}/actions/artifacts/{artifact_id}',
    tags: ['repository'],
    summary: 'Deletes a specific artifact for a workflow run',
    successStatus: 204,
  })
  .input(type({ owner: type('string'), repo: type('string'), artifact_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoActionsArtifactsArtifactIdZip = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/actions/artifacts/{artifact_id}/zip',
    tags: ['repository'],
    summary: 'Downloads a specific artifact for a workflow run redirects to blob url',
  })
  .input(type({ owner: type('string'), repo: type('string'), artifact_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoActionsJobs = os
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
  .output(ActionWorkflowJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoActionsJobsJobId = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/actions/jobs/{job_id}',
    tags: ['repository'],
    summary: 'Gets a specific workflow job for a workflow run',
    successDescription: 'WorkflowJob',
  })
  .input(type({ owner: type('string'), repo: type('string'), job_id: type('string') }))
  .output(ActionWorkflowJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoActionsJobsJobIdLogs = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoActionsRunners = os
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
  .output(ActionRunnersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoActionsRunnersRegistrationToken = os
  .route({
    method: 'POST',
    path: '/repos/{owner}/{repo}/actions/runners/registration-token',
    tags: ['repository'],
    summary: "Get a repository's actions runner registration token",
    successDescription: 'RegistrationToken is response related to registration token',
  })
  .input(type({ owner: type('string'), repo: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoActionsRunnersRunnerId = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/actions/runners/{runner_id}',
    tags: ['repository'],
    summary: 'Get a repo-level runner',
    successDescription: 'Runner',
  })
  .input(type({ owner: type('string'), repo: type('string'), runner_id: type('string') }))
  .output(ActionRunnerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoActionsRunnersRunnerId = os
  .route({
    method: 'DELETE',
    path: '/repos/{owner}/{repo}/actions/runners/{runner_id}',
    tags: ['repository'],
    summary: 'Delete a repo-level runner',
    successStatus: 204,
    successDescription: 'runner has been deleted',
  })
  .input(type({ owner: type('string'), repo: type('string'), runner_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReposOwnerRepoActionsRunnersRunnerId = os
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
  .output(ActionRunnerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoActionsRuns = os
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
  .output(ActionWorkflowRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoActionsRunsRun = os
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
  .output(ActionWorkflowRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoActionsRunsRun = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoActionsRunsRunApprove = os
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
  .output(ActionWorkflowRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoActionsRunsRunArtifacts = os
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
  .output(ActionArtifactsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoActionsRunsRunAttemptsAttempt = os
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
  .output(ActionWorkflowRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoActionsRunsRunAttemptsAttemptJobs = os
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
  .output(ActionWorkflowJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoActionsRunsRunCancel = os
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
  .output(ActionWorkflowRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoActionsRunsRunForceCancel = os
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
  .output(ActionWorkflowRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoActionsRunsRunJobs = os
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
  .output(ActionWorkflowJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoActionsRunsRunJobsJobIdRerun = os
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
  .output(ActionWorkflowJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoActionsRunsRunLogs = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoActionsRunsRunRerun = os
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
  .output(ActionWorkflowRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoActionsRunsRunRerunFailedJobs = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoActionsSecrets = os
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
  .output(type(SecretSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putReposOwnerRepoActionsSecretsSecretname = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoActionsSecretsSecretname = os
  .route({
    method: 'DELETE',
    path: '/repos/{owner}/{repo}/actions/secrets/{secretname}',
    tags: ['repository'],
    summary: 'Delete a secret in a repository',
    successStatus: 204,
    successDescription: 'delete one secret of the repository',
  })
  .input(type({ owner: type('string'), repo: type('string'), secretname: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoActionsTasks = os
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
  .output(ActionTaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoActionsVariables = os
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
  .output(type(ActionVariableSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoActionsVariablesVariablename = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/actions/variables/{variablename}',
    tags: ['repository'],
    summary: 'Get a repo-level variable',
    successDescription: 'ActionVariable',
  })
  .input(type({ owner: type('string'), repo: type('string'), variablename: type('string') }))
  .output(ActionVariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoActionsVariablesVariablename = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putReposOwnerRepoActionsVariablesVariablename = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoActionsVariablesVariablename = os
  .route({
    method: 'DELETE',
    path: '/repos/{owner}/{repo}/actions/variables/{variablename}',
    tags: ['repository'],
    summary: 'Delete a repo-level variable',
    successDescription: 'ActionVariable',
  })
  .input(type({ owner: type('string'), repo: type('string'), variablename: type('string') }))
  .output(ActionVariableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoActionsWorkflows = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/actions/workflows',
    tags: ['repository'],
    summary: 'List repository workflows',
    successDescription: 'ActionWorkflowList',
  })
  .input(type({ owner: type('string'), repo: type('string') }))
  .output(ActionWorkflowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoActionsWorkflowsWorkflowId = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/actions/workflows/{workflow_id}',
    tags: ['repository'],
    summary: 'Get a workflow',
    successDescription: 'ActionWorkflow',
  })
  .input(type({ owner: type('string'), repo: type('string'), workflow_id: type('string') }))
  .output(ActionWorkflowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putReposOwnerRepoActionsWorkflowsWorkflowIdDisable = os
  .route({
    method: 'PUT',
    path: '/repos/{owner}/{repo}/actions/workflows/{workflow_id}/disable',
    tags: ['repository'],
    summary: 'Disable a workflow',
    successStatus: 204,
  })
  .input(type({ owner: type('string'), repo: type('string'), workflow_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoActionsWorkflowsWorkflowIdDispatches = os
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
      'return_run_details?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
  .output(RunDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putReposOwnerRepoActionsWorkflowsWorkflowIdEnable = os
  .route({
    method: 'PUT',
    path: '/repos/{owner}/{repo}/actions/workflows/{workflow_id}/enable',
    tags: ['repository'],
    summary: 'Enable a workflow',
    successStatus: 204,
  })
  .input(type({ owner: type('string'), repo: type('string'), workflow_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoActionsWorkflowsWorkflowIdRuns = os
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
  .output(ActionWorkflowRunsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoActivitiesFeeds = os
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
  .output(type(ActivitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoArchiveArchive = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoAssignees = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/assignees',
    tags: ['repository'],
    summary: 'Return all users that have write access and can be assigned to issues',
    successDescription: 'UserList',
  })
  .input(type({ owner: type('string'), repo: type('string') }))
  .output(type(UserSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoAssigneesAssignee = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/assignees/{assignee}',
    tags: ['repository'],
    summary: 'Check if a user can be assigned to issues in a repository',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(type({ owner: type('string'), repo: type('string'), assignee: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoAvatar = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoAvatar = os
  .route({
    method: 'DELETE',
    path: '/repos/{owner}/{repo}/avatar',
    tags: ['repository'],
    summary: 'Delete avatar',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(type({ owner: type('string'), repo: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoBranchProtections = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/branch_protections',
    tags: ['repository'],
    summary: 'List branch protections for a repository',
    successDescription: 'BranchProtectionList',
  })
  .input(type({ owner: type('string'), repo: type('string') }))
  .output(type(BranchProtectionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoBranchProtections = os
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
  .output(BranchProtectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoBranchProtectionsPriority = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoBranchProtectionsName = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/branch_protections/{name}',
    tags: ['repository'],
    summary: 'Get a specific branch protection for the repository',
    successDescription: 'BranchProtection',
  })
  .input(type({ owner: type('string'), repo: type('string'), name: type('string') }))
  .output(BranchProtectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoBranchProtectionsName = os
  .route({
    method: 'DELETE',
    path: '/repos/{owner}/{repo}/branch_protections/{name}',
    tags: ['repository'],
    summary: 'Delete a specific branch protection for the repository',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(type({ owner: type('string'), repo: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReposOwnerRepoBranchProtectionsName = os
  .route({
    method: 'PATCH',
    path: '/repos/{owner}/{repo}/branch_protections/{name}',
    tags: ['repository'],
    summary: 'Edit a branch protections for a repository. Only fields that are set will be changed',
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
  .output(BranchProtectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoBranches = os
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
  .output(type(BranchSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoBranches = os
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
      'old_ref_name?': type('string').describe('Name of the old branch/tag/commit to create from'),
    }),
  )
  .output(BranchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoBranchesBranch = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/branches/{branch}',
    tags: ['repository'],
    summary:
      'Retrieve a specific branch from a repository, including its effective branch protection',
    successDescription: 'Branch',
  })
  .input(type({ owner: type('string'), repo: type('string'), branch: type('string') }))
  .output(BranchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putReposOwnerRepoBranchesBranch = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoBranchesBranch = os
  .route({
    method: 'DELETE',
    path: '/repos/{owner}/{repo}/branches/{branch}',
    tags: ['repository'],
    summary: 'Delete a specific branch from a repository',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(type({ owner: type('string'), repo: type('string'), branch: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReposOwnerRepoBranchesBranch = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoCodeSearch = os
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
  .output(CodeSearchResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoCollaborators = os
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
  .output(type(UserSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoCollaboratorsCollaborator = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/collaborators/{collaborator}',
    tags: ['repository'],
    summary: 'Check if a user is a collaborator of a repository',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(type({ owner: type('string'), repo: type('string'), collaborator: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putReposOwnerRepoCollaboratorsCollaborator = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoCollaboratorsCollaborator = os
  .route({
    method: 'DELETE',
    path: '/repos/{owner}/{repo}/collaborators/{collaborator}',
    tags: ['repository'],
    summary: 'Delete a collaborator from a repository',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(type({ owner: type('string'), repo: type('string'), collaborator: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoCollaboratorsCollaboratorPermission = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/collaborators/{collaborator}/permission',
    tags: ['repository'],
    summary: 'Get repository permissions for a user',
    successDescription: 'RepoCollaboratorPermission',
  })
  .input(type({ owner: type('string'), repo: type('string'), collaborator: type('string') }))
  .output(RepoCollaboratorPermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoCommits = os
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
  .output(type(CommitSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoCommitsRefStatus = os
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
  .output(CombinedStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoCommitsRefStatuses = os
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
  .output(type(CommitStatusSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoCommitsShaPull = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/commits/{sha}/pull',
    tags: ['repository'],
    summary: 'Get the merged pull request of the commit',
    successDescription: 'PullRequest',
  })
  .input(type({ owner: type('string'), repo: type('string'), sha: type('string') }))
  .output(PullRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoCompareBasehead = os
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
  .output(CompareSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoContents = os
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
  .output(type(ContentsResponseSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoContents = os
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
  .output(FilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoContentsExtFilepath = os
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
  .output(ContentsExtResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoContentsFilepath = os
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
  .output(ContentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoContentsFilepath = os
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
  .output(FileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putReposOwnerRepoContentsFilepath = os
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
  .output(FileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoContentsFilepath = os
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
  .output(FileDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoDiffpatch = os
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
  .output(FileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoEditorconfigFilepath = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoFileContents = os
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
  .output(type(ContentsResponseSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoFileContents = os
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
  .output(type(ContentsResponseSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoForks = os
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
  .output(type(RepositorySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoForks = os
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
  .output(RepositorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoGitBlobsSha = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/git/blobs/{sha}',
    tags: ['repository'],
    summary: 'Gets the blob of a repository.',
    successDescription: 'GitBlobResponse',
  })
  .input(type({ owner: type('string'), repo: type('string'), sha: type('string') }))
  .output(GitBlobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoGitCommitsSha = os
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
  .output(CommitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoGitCommitsShaDiffType = os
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
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoGitNotesSha = os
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
  .output(NoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoGitRefs = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/git/refs',
    tags: ['repository'],
    summary: "Get specified ref or filtered repository's refs",
    successDescription: 'ReferenceList',
  })
  .input(type({ owner: type('string'), repo: type('string') }))
  .output(type(ReferenceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoGitRefsRef = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/git/refs/{ref}',
    tags: ['repository'],
    summary: "Get specified ref or filtered repository's refs",
    successDescription: 'ReferenceList',
  })
  .input(type({ owner: type('string'), repo: type('string'), ref: type('string') }))
  .output(type(ReferenceSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoGitTagsSha = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/git/tags/{sha}',
    tags: ['repository'],
    summary: 'Gets the tag object of an annotated tag (not lightweight tags)',
    successDescription: 'AnnotatedTag',
  })
  .input(type({ owner: type('string'), repo: type('string'), sha: type('string') }))
  .output(AnnotatedTagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoGitTreesSha = os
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
      'recursive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .output(GitTreeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoHooks = os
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
  .output(type(HookSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoHooks = os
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
  .output(HookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoHooksGit = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/hooks/git',
    tags: ['repository'],
    summary: 'List the Git hooks in a repository',
    successDescription: 'GitHookList',
  })
  .input(type({ owner: type('string'), repo: type('string') }))
  .output(type(GitHookSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoHooksGitId = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/hooks/git/{id}',
    tags: ['repository'],
    summary: 'Get a Git hook',
    successDescription: 'GitHook',
  })
  .input(type({ owner: type('string'), repo: type('string'), id: type('string') }))
  .output(GitHookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoHooksGitId = os
  .route({
    method: 'DELETE',
    path: '/repos/{owner}/{repo}/hooks/git/{id}',
    tags: ['repository'],
    summary: 'Delete a Git hook in a repository',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(type({ owner: type('string'), repo: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReposOwnerRepoHooksGitId = os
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
  .output(GitHookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoHooksId = os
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
  .output(HookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoHooksId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReposOwnerRepoHooksId = os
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
      'config?': type({ '[string]': 'string' }).describe('Configuration settings for the webhook'),
      'events?': type('string[]').describe(
        'List of events that trigger this webhook, omitted or empty keeps the current events',
      ),
      'name?': type('string').describe('Optional human-readable name'),
    }),
  )
  .output(HookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoHooksIdDeliveries = os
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
  .output(type(HookDeliverySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoHooksIdDeliveriesUuid = os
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
  .output(HookDeliverySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoHooksIdTests = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoIssueConfig = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/issue_config',
    tags: ['repository'],
    summary: 'Returns the issue config for a repo',
    successDescription: 'RepoIssueConfig',
  })
  .input(type({ owner: type('string'), repo: type('string') }))
  .output(IssueConfigSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoIssueConfigValidate = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/issue_config/validate',
    tags: ['repository'],
    summary: 'Returns the validation information for a issue config',
    successDescription: 'RepoIssueConfigValidation',
  })
  .input(type({ owner: type('string'), repo: type('string') }))
  .output(IssueConfigValidationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoIssueTemplates = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/issue_templates',
    tags: ['repository'],
    summary: 'Get available issue templates for a repository',
    successDescription: 'IssueTemplates',
  })
  .input(type({ owner: type('string'), repo: type('string') }))
  .output(type(IssueTemplateSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoIssues = os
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
  .output(type(IssueSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoIssues = os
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
  .output(IssueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoIssuesComments = os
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
  .output(type(CommentSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoIssuesCommentsId = os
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
  .output(CommentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoIssuesCommentsId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReposOwnerRepoIssuesCommentsId = os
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
  .output(CommentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoIssuesCommentsIdAssets = os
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
  .output(type(AttachmentSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoIssuesCommentsIdAssets = os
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
  .output(AttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoIssuesCommentsIdAssetsAttachmentId = os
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
  .output(AttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoIssuesCommentsIdAssetsAttachmentId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReposOwnerRepoIssuesCommentsIdAssetsAttachmentId = os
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
  .output(AttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoIssuesCommentsIdReactions = os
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
  .output(type(ReactionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoIssuesCommentsIdReactions = os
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
  .output(ReactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoIssuesCommentsIdReactions = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoIssuesPinned = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/issues/pinned',
    tags: ['repository'],
    summary: "List a repo's pinned issues",
    successDescription: 'IssueList',
  })
  .input(type({ owner: type('string'), repo: type('string') }))
  .output(type(IssueSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoIssuesIndex = os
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
  .output(IssueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoIssuesIndex = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReposOwnerRepoIssuesIndex = os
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
  .output(IssueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoIssuesIndexAssets = os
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
  .output(type(AttachmentSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoIssuesIndexAssets = os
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
  .output(AttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoIssuesIndexAssetsAttachmentId = os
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
  .output(AttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoIssuesIndexAssetsAttachmentId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReposOwnerRepoIssuesIndexAssetsAttachmentId = os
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
  .output(AttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoIssuesIndexAssignees = os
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
  .output(IssueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoIssuesIndexAssignees = os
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
  .output(IssueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoIssuesIndexAssigneesAssignee = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoIssuesIndexBlocks = os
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
  .output(type(IssueSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoIssuesIndexBlocks = os
  .route({
    method: 'POST',
    path: '/repos/{owner}/{repo}/issues/{index}/blocks',
    tags: ['issue'],
    summary: 'Block the issue given in the body by the issue in path',
    successStatus: 201,
    successDescription: 'Issue',
  })
  .input(type({ owner: type('string'), repo: type('string'), index: type('string') }))
  .output(IssueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoIssuesIndexBlocks = os
  .route({
    method: 'DELETE',
    path: '/repos/{owner}/{repo}/issues/{index}/blocks',
    tags: ['issue'],
    summary: 'Unblock the issue given in the body by the issue in path',
    successDescription: 'Issue',
  })
  .input(type({ owner: type('string'), repo: type('string'), index: type('string') }))
  .output(IssueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoIssuesIndexComments = os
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
  .output(type(CommentSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoIssuesIndexComments = os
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
  .output(CommentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoIssuesIndexCommentsId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReposOwnerRepoIssuesIndexCommentsId = os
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
  .output(CommentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoIssuesIndexDeadline = os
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
  .output(IssueDeadlineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoIssuesIndexDependencies = os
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
  .output(type(IssueSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoIssuesIndexDependencies = os
  .route({
    method: 'POST',
    path: '/repos/{owner}/{repo}/issues/{index}/dependencies',
    tags: ['issue'],
    summary: 'Make the issue in the url depend on the issue in the form.',
    successStatus: 201,
    successDescription: 'Issue',
  })
  .input(type({ owner: type('string'), repo: type('string'), index: type('string') }))
  .output(IssueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoIssuesIndexDependencies = os
  .route({
    method: 'DELETE',
    path: '/repos/{owner}/{repo}/issues/{index}/dependencies',
    tags: ['issue'],
    summary: 'Remove an issue dependency',
    successDescription: 'Issue',
  })
  .input(type({ owner: type('string'), repo: type('string'), index: type('string') }))
  .output(IssueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoIssuesIndexLabels = os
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
  .output(type(LabelSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoIssuesIndexLabels = os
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
  .output(type(LabelSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putReposOwnerRepoIssuesIndexLabels = os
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
  .output(type(LabelSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoIssuesIndexLabels = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoIssuesIndexLabelsId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putReposOwnerRepoIssuesIndexLock = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoIssuesIndexLock = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoIssuesIndexPin = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoIssuesIndexPin = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReposOwnerRepoIssuesIndexPinPosition = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoIssuesIndexReactions = os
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
  .output(type(ReactionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoIssuesIndexReactions = os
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
  .output(ReactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoIssuesIndexReactions = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoIssuesIndexStopwatchDelete = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoIssuesIndexStopwatchStart = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoIssuesIndexStopwatchStop = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoIssuesIndexSubscriptions = os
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
  .output(type(UserSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoIssuesIndexSubscriptionsCheck = os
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
  .output(WatchInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putReposOwnerRepoIssuesIndexSubscriptionsUser = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoIssuesIndexSubscriptionsUser = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoIssuesIndexTimeline = os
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
  .output(type(TimelineCommentSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoIssuesIndexTimes = os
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
  .output(type(TrackedTimeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoIssuesIndexTimes = os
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
  .output(TrackedTimeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoIssuesIndexTimes = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoIssuesIndexTimesId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoKeys = os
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
  .output(type(DeployKeySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoKeys = os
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
  .output(DeployKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoKeysTokens = os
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
  .output(DeployKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoKeysId = os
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
  .output(DeployKeySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoKeysId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoLabels = os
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
  .output(type(LabelSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoLabels = os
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
  .output(LabelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoLabelsId = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/labels/{id}',
    tags: ['issue'],
    summary: 'Get a single label',
    successDescription: 'Label',
  })
  .input(type({ owner: type('string'), repo: type('string'), id: type('string') }))
  .output(LabelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoLabelsId = os
  .route({
    method: 'DELETE',
    path: '/repos/{owner}/{repo}/labels/{id}',
    tags: ['issue'],
    summary: 'Delete a label',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(type({ owner: type('string'), repo: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReposOwnerRepoLabelsId = os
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
  .output(LabelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoLanguages = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoLicenses = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/licenses',
    tags: ['repository'],
    summary: 'Get repo licenses',
    successDescription: 'LicensesList',
  })
  .input(type({ owner: type('string'), repo: type('string') }))
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoMediaFilepath = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoMergeQueueBranch = os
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
  .output(type(MergeQueueEntrySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoMergeQueueBranch = os
  .route({
    method: 'DELETE',
    path: '/repos/{owner}/{repo}/merge-queue/{branch}',
    tags: ['repository'],
    summary: 'Remove all pull requests from the merge queue of a branch',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(type({ owner: type('string'), repo: type('string'), branch: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoMergeUpstream = os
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
  .output(MergeUpstreamResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoMilestones = os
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
  .output(type(MilestoneSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoMilestones = os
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
  .output(MilestoneSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoMilestonesId = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/milestones/{id}',
    tags: ['issue'],
    summary: 'Get a milestone',
    successDescription: 'Milestone',
  })
  .input(type({ owner: type('string'), repo: type('string'), id: type('string') }))
  .output(MilestoneSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoMilestonesId = os
  .route({
    method: 'DELETE',
    path: '/repos/{owner}/{repo}/milestones/{id}',
    tags: ['issue'],
    summary: 'Delete a milestone',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(type({ owner: type('string'), repo: type('string'), id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReposOwnerRepoMilestonesId = os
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
  .output(MilestoneSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoMirrorSync = os
  .route({
    method: 'POST',
    path: '/repos/{owner}/{repo}/mirror-sync',
    tags: ['repository'],
    summary: 'Sync a mirrored repository',
    successDescription: 'APIEmpty is an empty response',
  })
  .input(type({ owner: type('string'), repo: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoNewPinAllowed = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/new_pin_allowed',
    tags: ['repository'],
    summary: 'Returns if new Issue Pins are allowed',
    successDescription: 'RepoNewIssuePinsAllowed',
  })
  .input(type({ owner: type('string'), repo: type('string') }))
  .output(NewIssuePinsAllowedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoNotifications = os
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
  .output(type(NotificationThreadSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putReposOwnerRepoNotifications = os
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
  .output(type(NotificationThreadSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoProjects = os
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
  .output(type(ProjectSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoProjects = os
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
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoProjectsId = os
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
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoProjectsId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReposOwnerRepoProjectsId = os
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
  .output(ProjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoProjectsIdColumns = os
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
  .output(type(ProjectColumnSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoProjectsIdColumns = os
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
  .output(ProjectColumnSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoProjectsIdColumnsMove = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoProjectsIdColumnsColumnId = os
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
  .output(ProjectColumnSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoProjectsIdColumnsColumnId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReposOwnerRepoProjectsIdColumnsColumnId = os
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
  .output(ProjectColumnSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoProjectsIdColumnsColumnIdDefault = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoProjectsIdColumnsColumnIdIssues = os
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
  .output(type(IssueSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoProjectsIdColumnsColumnIdIssuesIssueId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoProjectsIdColumnsColumnIdIssuesIssueId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoProjectsIdIssuesIssueIdMove = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoProjectsIdWorkflows = os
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
  .output(type(ProjectWorkflowSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoProjectsIdWorkflows = os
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
  .output(ProjectWorkflowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoProjectsIdWorkflowsWorkflowId = os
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
  .output(ProjectWorkflowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoProjectsIdWorkflowsWorkflowId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReposOwnerRepoProjectsIdWorkflowsWorkflowId = os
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
  .output(ProjectWorkflowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoPulls = os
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
  .output(type(PullRequestSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoPulls = os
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
  .output(PullRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoPullsCommentsIdResolve = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoPullsCommentsIdUnresolve = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoPullsPinned = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/pulls/pinned',
    tags: ['repository'],
    summary: "List a repo's pinned pull requests",
    successDescription: 'PullRequestList',
  })
  .input(type({ owner: type('string'), repo: type('string') }))
  .output(type(PullRequestSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoPullsBaseHead = os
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
  .output(PullRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoPullsIndex = os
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
  .output(PullRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReposOwnerRepoPullsIndex = os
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
  .output(PullRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoPullsIndexDiffType = os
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
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoPullsIndexCommentsIdReplies = os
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
  .output(PullReviewCommentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoPullsIndexCommits = os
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
  .output(type(CommitSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoPullsIndexFiles = os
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
  .output(type(ChangedFileSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoPullsIndexMerge = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoPullsIndexMerge = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoPullsIndexMerge = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoPullsIndexMergeQueue = os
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
  .output(MergeQueueEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoPullsIndexMergeQueue = os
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
  .output(MergeQueueEntrySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoPullsIndexMergeQueue = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoPullsIndexRequestedReviewers = os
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
  .output(type(PullReviewSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoPullsIndexRequestedReviewers = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoPullsIndexReviews = os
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
  .output(type(PullReviewSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoPullsIndexReviews = os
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
  .output(PullReviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoPullsIndexReviewsId = os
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
  .output(PullReviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoPullsIndexReviewsId = os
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
  .output(PullReviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putReposOwnerRepoPullsIndexReviewsId = os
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
  .output(PullReviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoPullsIndexReviewsId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoPullsIndexReviewsIdComments = os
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
  .output(type(PullReviewCommentSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoPullsIndexReviewsIdDismissals = os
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
  .output(PullReviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoPullsIndexReviewsIdUndismissals = os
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
  .output(PullReviewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoPullsIndexUpdate = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoPushMirrors = os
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
  .output(type(PushMirrorSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoPushMirrors = os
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
  .output(PushMirrorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoPushMirrorsSync = os
  .route({
    method: 'POST',
    path: '/repos/{owner}/{repo}/push_mirrors-sync',
    tags: ['repository'],
    summary: 'Sync all push mirrored repository',
    successDescription: 'APIEmpty is an empty response',
  })
  .input(type({ owner: type('string'), repo: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoPushMirrorsName = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/push_mirrors/{name}',
    tags: ['repository'],
    summary: 'Get push mirror of the repository by remoteName',
    successDescription: 'PushMirror',
  })
  .input(type({ owner: type('string'), repo: type('string'), name: type('string') }))
  .output(PushMirrorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoPushMirrorsName = os
  .route({
    method: 'DELETE',
    path: '/repos/{owner}/{repo}/push_mirrors/{name}',
    tags: ['repository'],
    summary: 'deletes a push mirror from a repository by remoteName',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(type({ owner: type('string'), repo: type('string'), name: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoRawFilepath = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoReleases = os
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
  .output(type(ReleaseSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoReleases = os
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
  .output(ReleaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoReleasesLatest = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/releases/latest',
    tags: ['repository'],
    summary:
      'Gets the release set as latest, else the most recent non-prerelease, non-draft release of a repository by created_at',
    successDescription: 'Release',
  })
  .input(type({ owner: type('string'), repo: type('string') }))
  .output(ReleaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoReleasesTagsTag = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/releases/tags/{tag}',
    tags: ['repository'],
    summary: 'Get a release by tag name',
    successDescription: 'Release',
  })
  .input(type({ owner: type('string'), repo: type('string'), tag: type('string') }))
  .output(ReleaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoReleasesTagsTag = os
  .route({
    method: 'DELETE',
    path: '/repos/{owner}/{repo}/releases/tags/{tag}',
    tags: ['repository'],
    summary: 'Delete a release by tag name',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(type({ owner: type('string'), repo: type('string'), tag: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoReleasesId = os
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
  .output(ReleaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoReleasesId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReposOwnerRepoReleasesId = os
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
  .output(ReleaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoReleasesIdAssets = os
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
  .output(type(AttachmentSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoReleasesIdAssets = os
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
  .output(AttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoReleasesIdAssetsAttachmentId = os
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
  .output(AttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoReleasesIdAssetsAttachmentId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReposOwnerRepoReleasesIdAssetsAttachmentId = os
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
  .output(AttachmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoReviewers = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/reviewers',
    tags: ['repository'],
    summary: 'Return all users that can be requested to review in this repo',
    successDescription: 'UserList',
  })
  .input(type({ owner: type('string'), repo: type('string') }))
  .output(type(UserSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoSigningKeyGpg = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/signing-key.gpg',
    tags: ['repository'],
    summary: 'Get signing-key.gpg for given repository',
    successDescription: 'GPG armored public key',
  })
  .input(type({ owner: type('string'), repo: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoSigningKeyPub = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/signing-key.pub',
    tags: ['repository'],
    summary: 'Get signing-key.pub for given repository',
    successDescription: 'ssh public key',
  })
  .input(type({ owner: type('string'), repo: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoStargazers = os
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
  .output(type(UserSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoStatusesSha = os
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
  .output(type(CommitStatusSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoStatusesSha = os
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
  .output(CommitStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoSubscribers = os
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
  .output(type(UserSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoSubscription = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/subscription',
    tags: ['repository'],
    summary: 'Check if the current user is watching a repo',
    successDescription: 'WatchInfo',
  })
  .input(type({ owner: type('string'), repo: type('string') }))
  .output(WatchInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putReposOwnerRepoSubscription = os
  .route({
    method: 'PUT',
    path: '/repos/{owner}/{repo}/subscription',
    tags: ['repository'],
    summary: 'Watch a repo',
    successDescription: 'WatchInfo',
  })
  .input(type({ owner: type('string'), repo: type('string') }))
  .output(WatchInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoSubscription = os
  .route({
    method: 'DELETE',
    path: '/repos/{owner}/{repo}/subscription',
    tags: ['repository'],
    summary: 'Unwatch a repo',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(type({ owner: type('string'), repo: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoTagProtections = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/tag_protections',
    tags: ['repository'],
    summary: 'List tag protections for a repository',
    successDescription: 'TagProtectionList',
  })
  .input(type({ owner: type('string'), repo: type('string') }))
  .output(type(TagProtectionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoTagProtections = os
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
  .output(TagProtectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoTagProtectionsId = os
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
  .output(TagProtectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoTagProtectionsId = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReposOwnerRepoTagProtectionsId = os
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
  .output(TagProtectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoTags = os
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
  .output(type(TagSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoTags = os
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
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoTagsTag = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/tags/{tag}',
    tags: ['repository'],
    summary: 'Get the tag of a repository by tag name',
    successDescription: 'Tag',
  })
  .input(type({ owner: type('string'), repo: type('string'), tag: type('string') }))
  .output(TagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoTagsTag = os
  .route({
    method: 'DELETE',
    path: '/repos/{owner}/{repo}/tags/{tag}',
    tags: ['repository'],
    summary: "Delete a repository's tag by name",
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(type({ owner: type('string'), repo: type('string'), tag: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoTeams = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/teams',
    tags: ['repository'],
    summary: "List a repository's teams",
    successDescription: 'TeamList',
  })
  .input(type({ owner: type('string'), repo: type('string') }))
  .output(type(TeamSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoTeamsTeam = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/teams/{team}',
    tags: ['repository'],
    summary: 'Check if a team is assigned to a repository',
    successDescription: 'Team',
  })
  .input(type({ owner: type('string'), repo: type('string'), team: type('string') }))
  .output(TeamSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putReposOwnerRepoTeamsTeam = os
  .route({
    method: 'PUT',
    path: '/repos/{owner}/{repo}/teams/{team}',
    tags: ['repository'],
    summary: 'Add a team to a repository',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(type({ owner: type('string'), repo: type('string'), team: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoTeamsTeam = os
  .route({
    method: 'DELETE',
    path: '/repos/{owner}/{repo}/teams/{team}',
    tags: ['repository'],
    summary: 'Delete a team from a repository',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(type({ owner: type('string'), repo: type('string'), team: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoTimes = os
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
  .output(type(TrackedTimeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoTimesUser = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/times/{user}',
    tags: ['repository'],
    summary: "List a user's tracked times in a repo",
    deprecated: true,
    successDescription: 'TrackedTimeList',
  })
  .input(type({ owner: type('string'), repo: type('string'), user: type('string') }))
  .output(type(TrackedTimeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoTopics = os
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
  .output(TopicNameSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putReposOwnerRepoTopics = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putReposOwnerRepoTopicsTopic = os
  .route({
    method: 'PUT',
    path: '/repos/{owner}/{repo}/topics/{topic}',
    tags: ['repository'],
    summary: 'Add a topic to a repository',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(type({ owner: type('string'), repo: type('string'), topic: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoTopicsTopic = os
  .route({
    method: 'DELETE',
    path: '/repos/{owner}/{repo}/topics/{topic}',
    tags: ['repository'],
    summary: 'Delete a topic from a repository',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(type({ owner: type('string'), repo: type('string'), topic: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoTransfer = os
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
  .output(RepositorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoTransferAccept = os
  .route({
    method: 'POST',
    path: '/repos/{owner}/{repo}/transfer/accept',
    tags: ['repository'],
    summary: 'Accept a repo transfer',
    successStatus: 202,
    successDescription: 'Repository',
  })
  .input(type({ owner: type('string'), repo: type('string') }))
  .output(RepositorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoTransferReject = os
  .route({
    method: 'POST',
    path: '/repos/{owner}/{repo}/transfer/reject',
    tags: ['repository'],
    summary: 'Reject a repo transfer',
    successDescription: 'Repository',
  })
  .input(type({ owner: type('string'), repo: type('string') }))
  .output(RepositorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoWikiNew = os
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
  .output(WikiPageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoWikiPagePageName = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/wiki/page/{pageName}',
    tags: ['repository'],
    summary: 'Get a wiki page',
    successDescription: 'WikiPage',
  })
  .input(type({ owner: type('string'), repo: type('string'), pageName: type('string') }))
  .output(WikiPageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoWikiPagePageName = os
  .route({
    method: 'DELETE',
    path: '/repos/{owner}/{repo}/wiki/page/{pageName}',
    tags: ['repository'],
    summary: 'Delete a wiki page',
    successStatus: 204,
    successDescription: 'APIEmpty is an empty response',
  })
  .input(type({ owner: type('string'), repo: type('string'), pageName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchReposOwnerRepoWikiPagePageName = os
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
  .output(WikiPageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoWikiPages = os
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
  .output(type(WikiPageMetaDataSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoWikiRevisionsPageName = os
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
  .output(WikiCommitListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposTemplateOwnerTemplateRepoGenerate = os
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
      'protected_branch?': type('boolean').describe('include protected branches in template repo'),
      'topics?': type('boolean').describe('include topics in template repo'),
      'webhooks?': type('boolean').describe('include webhooks in template repo'),
    }),
  )
  .output(RepositorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

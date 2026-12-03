import { os } from '@orpc/server'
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

export const getReposIssuesSearch = os
  .route({
    method: 'GET',
    path: '/repos/issues/search',
    tags: ['issue'],
    summary: 'Search for issues across the repositories that the user has access to',
    successDescription: 'IssueList',
  })
  .input(
    z.object({
      state: z.enum(['open', 'closed', 'all']).default('open').exactOptional(),
      labels: z.string().exactOptional(),
      milestones: z.string().exactOptional(),
      q: z.string().exactOptional(),
      type: z.enum(['issues', 'pulls']).exactOptional(),
      since: z.iso.datetime({ offset: true }).exactOptional(),
      before: z.iso.datetime({ offset: true }).exactOptional(),
      assigned: z.stringbool().default(false).exactOptional(),
      created: z.stringbool().default(false).exactOptional(),
      mentioned: z.stringbool().default(false).exactOptional(),
      review_requested: z.stringbool().default(false).exactOptional(),
      reviewed: z.stringbool().default(false).exactOptional(),
      owner: z.string().exactOptional(),
      created_by: z.string().exactOptional(),
      team: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(IssueSchema))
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
    z.object({
      q: z.string().exactOptional(),
      topic: z.stringbool().exactOptional(),
      includeDesc: z.stringbool().exactOptional(),
      uid: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      priority_owner_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      team_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      starredBy: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      private: z.stringbool().exactOptional(),
      is_private: z.stringbool().exactOptional(),
      template: z.stringbool().exactOptional(),
      archived: z.stringbool().exactOptional(),
      mode: z.string().exactOptional(),
      exclusive: z.stringbool().exactOptional(),
      sort: z.string().exactOptional(),
      order: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .input(z.object({ owner: z.string(), repo: z.string() }))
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
  .input(z.object({ owner: z.string(), repo: z.string() }))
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
          description: 'set to an update style to be used by this repository: "merge" or "rebase".',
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
        .meta({ description: 'either `true` to enable actions unit, or `false` to disable them.' })
        .exactOptional(),
      has_code: z
        .boolean()
        .meta({
          description: 'either `true` to enable code for this repository or `false` to disable it.',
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
        .meta({ description: 'either `true` to enable packages unit, or `false` to disable them.' })
        .exactOptional(),
      has_projects: z
        .boolean()
        .meta({ description: 'either `true` to enable project unit, or `false` to disable them.' })
        .exactOptional(),
      has_pull_requests: z
        .boolean()
        .meta({
          description: 'either `true` to allow pull requests, or `false` to prevent pull request.',
        })
        .exactOptional(),
      has_releases: z
        .boolean()
        .meta({ description: 'either `true` to enable releases unit, or `false` to disable them.' })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoActionsArtifacts = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/actions/artifacts',
    tags: ['repository'],
    summary: 'Lists all artifacts for a repository',
    successDescription: 'ArtifactsList',
  })
  .input(z.object({ owner: z.string(), repo: z.string(), name: z.string().exactOptional() }))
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
  .input(z.object({ owner: z.string(), repo: z.string(), artifact_id: z.string() }))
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
  .input(z.object({ owner: z.string(), repo: z.string(), artifact_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoActionsArtifactsArtifactIdZip = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/actions/artifacts/{artifact_id}/zip',
    tags: ['repository'],
    summary: 'Downloads a specific artifact for a workflow run redirects to blob url',
  })
  .input(z.object({ owner: z.string(), repo: z.string(), artifact_id: z.string() }))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      status: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sort: z.string().exactOptional(),
      order: z.string().exactOptional(),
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
  .input(z.object({ owner: z.string(), repo: z.string(), job_id: z.string() }))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      job_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({ owner: z.string(), repo: z.string(), disabled: z.stringbool().exactOptional() }),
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
  .input(z.object({ owner: z.string(), repo: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoActionsRunnersRunnerId = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/actions/runners/{runner_id}',
    tags: ['repository'],
    summary: 'Get a repo-level runner',
    successDescription: 'Runner',
  })
  .input(z.object({ owner: z.string(), repo: z.string(), runner_id: z.string() }))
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
  .input(z.object({ owner: z.string(), repo: z.string(), runner_id: z.string() }))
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
    z.object({ owner: z.string(), repo: z.string(), runner_id: z.string(), disabled: z.boolean() }),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      event: z.string().exactOptional(),
      branch: z.string().exactOptional(),
      status: z.string().exactOptional(),
      actor: z.string().exactOptional(),
      head_sha: z.string().exactOptional(),
      exclude_pull_requests: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      run: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      run: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      run: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      run: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      name: z.string().exactOptional(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      run: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      attempt: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      run: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      attempt: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      status: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      run: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      run: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      run: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      status: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sort: z.string().exactOptional(),
      order: z.string().exactOptional(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      run: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      job_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      run: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      run: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      run: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(SecretSchema))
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
  .input(z.object({ owner: z.string(), repo: z.string(), secretname: z.string() }))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(ActionVariableSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoActionsVariablesVariablename = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/actions/variables/{variablename}',
    tags: ['repository'],
    summary: 'Get a repo-level variable',
    successDescription: 'ActionVariable',
  })
  .input(z.object({ owner: z.string(), repo: z.string(), variablename: z.string() }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoActionsVariablesVariablename = os
  .route({
    method: 'DELETE',
    path: '/repos/{owner}/{repo}/actions/variables/{variablename}',
    tags: ['repository'],
    summary: 'Delete a repo-level variable',
    successDescription: 'ActionVariable',
  })
  .input(z.object({ owner: z.string(), repo: z.string(), variablename: z.string() }))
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
  .input(z.object({ owner: z.string(), repo: z.string() }))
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
  .input(z.object({ owner: z.string(), repo: z.string(), workflow_id: z.string() }))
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
  .input(z.object({ owner: z.string(), repo: z.string(), workflow_id: z.string() }))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      workflow_id: z.string(),
      return_run_details: z.stringbool().exactOptional(),
      scoped_workflow_source_repo_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      inputs: z.record(z.string(), z.string()).exactOptional(),
      ref: z.string().meta({ examples: ['refs/heads/main'] }),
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
  .input(z.object({ owner: z.string(), repo: z.string(), workflow_id: z.string() }))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      workflow_id: z.string(),
      event: z.string().exactOptional(),
      branch: z.string().exactOptional(),
      status: z.string().exactOptional(),
      actor: z.string().exactOptional(),
      head_sha: z.string().exactOptional(),
      exclude_pull_requests: z.stringbool().exactOptional(),
      scoped_workflow_source_repo_id: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      date: z.iso.date().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(ActivitySchema))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      archive: z.string(),
      path: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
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
  .input(z.object({ owner: z.string(), repo: z.string() }))
  .output(z.array(UserSchema))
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
  .input(z.object({ owner: z.string(), repo: z.string(), assignee: z.string() }))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      image: z.string().meta({ description: 'image must be base64 encoded' }).exactOptional(),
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
  .input(z.object({ owner: z.string(), repo: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoBranchProtections = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/branch_protections',
    tags: ['repository'],
    summary: 'List branch protections for a repository',
    successDescription: 'BranchProtectionList',
  })
  .input(z.object({ owner: z.string(), repo: z.string() }))
  .output(z.array(BranchProtectionSchema))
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
          description: 'EnableForcePushAllowlist only takes effect when enable_force_push is true',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoBranchProtectionsName = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/branch_protections/{name}',
    tags: ['repository'],
    summary: 'Get a specific branch protection for the repository',
    successDescription: 'BranchProtection',
  })
  .input(z.object({ owner: z.string(), repo: z.string(), name: z.string() }))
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
  .input(z.object({ owner: z.string(), repo: z.string(), name: z.string() }))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      q: z.string().exactOptional(),
    }),
  )
  .output(z.array(BranchSchema))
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
  .input(z.object({ owner: z.string(), repo: z.string(), branch: z.string() }))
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
  .input(z.object({ owner: z.string(), repo: z.string(), branch: z.string() }))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      branch: z.string(),
      name: z.string().meta({ description: 'New branch name' }),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      q: z.string(),
      ref: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(UserSchema))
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
  .input(z.object({ owner: z.string(), repo: z.string(), collaborator: z.string() }))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      collaborator: z.string(),
      permission: RepoWritePermissionSchema.meta({
        description: 'Permission level to grant the collaborator',
      }).exactOptional(),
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
  .input(z.object({ owner: z.string(), repo: z.string(), collaborator: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoCollaboratorsCollaboratorPermission = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/collaborators/{collaborator}/permission',
    tags: ['repository'],
    summary: 'Get repository permissions for a user',
    successDescription: 'RepoCollaboratorPermission',
  })
  .input(z.object({ owner: z.string(), repo: z.string(), collaborator: z.string() }))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      sha: z.string().exactOptional(),
      path: z.string().exactOptional(),
      since: z.iso.datetime({ offset: true }).exactOptional(),
      until: z.iso.datetime({ offset: true }).exactOptional(),
      stat: z.stringbool().exactOptional(),
      verification: z.stringbool().exactOptional(),
      files: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      not: z.string().exactOptional(),
    }),
  )
  .output(z.array(CommitSchema))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      ref: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      ref: z.string(),
      sort: z
        .enum(['oldest', 'recentupdate', 'leastupdate', 'leastindex', 'highestindex'])
        .exactOptional(),
      state: z.enum(['pending', 'success', 'error', 'failure', 'warning']).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(CommitStatusSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoCommitsShaPull = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/commits/{sha}/pull',
    tags: ['repository'],
    summary: 'Get the merged pull request of the commit',
    successDescription: 'PullRequest',
  })
  .input(z.object({ owner: z.string(), repo: z.string(), sha: z.string() }))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      basehead: z.string(),
      output: z.enum(['diff', 'patch']).exactOptional(),
      verification: z.stringbool().exactOptional(),
      files: z.stringbool().exactOptional(),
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
  .input(z.object({ owner: z.string(), repo: z.string(), ref: z.string().exactOptional() }))
  .output(z.array(ContentsResponseSchema))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      filepath: z.string(),
      ref: z.string().exactOptional(),
      includes: z.string().exactOptional(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      filepath: z.string(),
      ref: z.string().exactOptional(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      filepath: z.string(),
      ref: z.string().exactOptional(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      ref: z.string().exactOptional(),
      body: z.string(),
    }),
  )
  .output(z.array(ContentsResponseSchema))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(RepositorySchema))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoGitBlobsSha = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/git/blobs/{sha}',
    tags: ['repository'],
    summary: 'Gets the blob of a repository.',
    successDescription: 'GitBlobResponse',
  })
  .input(z.object({ owner: z.string(), repo: z.string(), sha: z.string() }))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      sha: z.string(),
      stat: z.stringbool().exactOptional(),
      verification: z.stringbool().exactOptional(),
      files: z.stringbool().exactOptional(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      sha: z.string(),
      diffType: z.enum(['diff', 'patch']),
    }),
  )
  .output(z.string())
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      sha: z.string(),
      verification: z.stringbool().exactOptional(),
      files: z.stringbool().exactOptional(),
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
  .input(z.object({ owner: z.string(), repo: z.string() }))
  .output(z.array(ReferenceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoGitRefsRef = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/git/refs/{ref}',
    tags: ['repository'],
    summary: "Get specified ref or filtered repository's refs",
    successDescription: 'ReferenceList',
  })
  .input(z.object({ owner: z.string(), repo: z.string(), ref: z.string() }))
  .output(z.array(ReferenceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoGitTagsSha = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/git/tags/{sha}',
    tags: ['repository'],
    summary: 'Gets the tag object of an annotated tag (not lightweight tags)',
    successDescription: 'AnnotatedTag',
  })
  .input(z.object({ owner: z.string(), repo: z.string(), sha: z.string() }))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      sha: z.string(),
      recursive: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(HookSchema))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoHooksGit = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/hooks/git',
    tags: ['repository'],
    summary: 'List the Git hooks in a repository',
    successDescription: 'GitHookList',
  })
  .input(z.object({ owner: z.string(), repo: z.string() }))
  .output(z.array(GitHookSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoHooksGitId = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/hooks/git/{id}',
    tags: ['repository'],
    summary: 'Get a Git hook',
    successDescription: 'GitHook',
  })
  .input(z.object({ owner: z.string(), repo: z.string(), id: z.string() }))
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
  .input(z.object({ owner: z.string(), repo: z.string(), id: z.string() }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoHooksId = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/hooks/{id}',
    tags: ['repository'],
    summary: 'Get a hook',
    successDescription: 'Hook',
  })
  .input(z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }))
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
  .input(z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(HookDeliverySchema))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      uuid: z.string(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      ref: z.string().exactOptional(),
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
  .input(z.object({ owner: z.string(), repo: z.string() }))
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
  .input(z.object({ owner: z.string(), repo: z.string() }))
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
  .input(z.object({ owner: z.string(), repo: z.string() }))
  .output(z.array(IssueTemplateSchema))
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
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(IssueSchema))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      since: z.iso.datetime({ offset: true }).exactOptional(),
      before: z.iso.datetime({ offset: true }).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(CommentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoIssuesCommentsId = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/issues/comments/{id}',
    tags: ['issue'],
    summary: 'Get a comment',
    successDescription: 'Comment',
  })
  .input(z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }))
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
  .input(z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      body: z.string().meta({ description: 'Body is the updated comment text content' }),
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
  .input(z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }))
  .output(z.array(AttachmentSchema))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      name: z.string().exactOptional(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      attachment_id: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      attachment_id: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      attachment_id: z.coerce.bigint().pipe(z.int64()),
      name: z
        .string()
        .meta({ description: 'Name is the new filename for the attachment' })
        .exactOptional(),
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
  .input(z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }))
  .output(z.array(ReactionSchema))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      content: z
        .string()
        .meta({ description: 'The reaction content (e.g., emoji or reaction type)' })
        .exactOptional(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      content: z
        .string()
        .meta({ description: 'The reaction content (e.g., emoji or reaction type)' })
        .exactOptional(),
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
  .input(z.object({ owner: z.string(), repo: z.string() }))
  .output(z.array(IssueSchema))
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
    z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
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
    z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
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
    z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
  )
  .output(z.array(AttachmentSchema))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      name: z.string().exactOptional(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      attachment_id: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      attachment_id: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      attachment_id: z.coerce.bigint().pipe(z.int64()),
      name: z
        .string()
        .meta({ description: 'Name is the new filename for the attachment' })
        .exactOptional(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      assignees: z.array(z.string()).exactOptional(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      assignees: z.array(z.string()).exactOptional(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      assignee: z.string(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(IssueSchema))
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
  .input(z.object({ owner: z.string(), repo: z.string(), index: z.string() }))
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
  .input(z.object({ owner: z.string(), repo: z.string(), index: z.string() }))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      since: z.iso.datetime({ offset: true }).exactOptional(),
      before: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(z.array(CommentSchema))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      body: z.string().meta({ description: 'Body is the comment text content' }),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      id: z.coerce.bigint().pipe(z.int64()),
      body: z.string().meta({ description: 'Body is the updated comment text content' }),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(IssueSchema))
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
  .input(z.object({ owner: z.string(), repo: z.string(), index: z.string() }))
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
  .input(z.object({ owner: z.string(), repo: z.string(), index: z.string() }))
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
    z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
  )
  .output(z.array(LabelSchema))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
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
    z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      lock_reason: z.string().exactOptional(),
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
    z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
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
    z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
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
    z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      position: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(ReactionSchema))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      content: z
        .string()
        .meta({ description: 'The reaction content (e.g., emoji or reaction type)' })
        .exactOptional(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      content: z
        .string()
        .meta({ description: 'The reaction content (e.g., emoji or reaction type)' })
        .exactOptional(),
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
    z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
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
    z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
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
    z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(UserSchema))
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
    z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      user: z.string(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      user: z.string(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      since: z.iso.datetime({ offset: true }).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      before: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(z.array(TimelineCommentSchema))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      user: z.string().exactOptional(),
      since: z.iso.datetime({ offset: true }).exactOptional(),
      before: z.iso.datetime({ offset: true }).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(TrackedTimeSchema))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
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
    z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      key_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      fingerprint: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(DeployKeySchema))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoKeysId = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/keys/{id}',
    tags: ['repository'],
    summary: "Get a repository's key by id",
    successDescription: 'DeployKey',
  })
  .input(z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }))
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
  .input(z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(LabelSchema))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      color: z.string().meta({ examples: ['#00aabb'] }),
      description: z
        .string()
        .meta({ description: "Description provides additional context about the label's purpose" })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoLabelsId = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/labels/{id}',
    tags: ['issue'],
    summary: 'Get a single label',
    successDescription: 'Label',
  })
  .input(z.object({ owner: z.string(), repo: z.string(), id: z.string() }))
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
  .input(z.object({ owner: z.string(), repo: z.string(), id: z.string() }))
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
        .meta({ description: "Description provides additional context about the label's purpose" })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoLanguages = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/languages',
    tags: ['repository'],
    summary: 'Get languages and number of bytes of code written',
    successDescription: 'LanguageStatistics',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoLicenses = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/licenses',
    tags: ['repository'],
    summary: 'Get repo licenses',
    successDescription: 'LicensesList',
  })
  .input(z.object({ owner: z.string(), repo: z.string() }))
  .output(z.array(z.string()))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      filepath: z.string(),
      ref: z.string().exactOptional(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      branch: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(MergeQueueEntrySchema))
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
  .input(z.object({ owner: z.string(), repo: z.string(), branch: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoMergeUpstream = os
  .route({
    method: 'POST',
    path: '/repos/{owner}/{repo}/merge-upstream',
    tags: ['repository'],
    summary: 'Merge a branch from upstream',
  })
  .input(
    z.object({
      owner: z.string(),
      repo: z.string(),
      branch: z.string().exactOptional(),
      ff_only: z.boolean().exactOptional(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      state: z.string().exactOptional(),
      name: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(MilestoneSchema))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoMilestonesId = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/milestones/{id}',
    tags: ['issue'],
    summary: 'Get a milestone',
    successDescription: 'Milestone',
  })
  .input(z.object({ owner: z.string(), repo: z.string(), id: z.string() }))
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
  .input(z.object({ owner: z.string(), repo: z.string(), id: z.string() }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoMirrorSync = os
  .route({
    method: 'POST',
    path: '/repos/{owner}/{repo}/mirror-sync',
    tags: ['repository'],
    summary: 'Sync a mirrored repository',
    successDescription: 'APIEmpty is an empty response',
  })
  .input(z.object({ owner: z.string(), repo: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoNewPinAllowed = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/new_pin_allowed',
    tags: ['repository'],
    summary: 'Returns if new Issue Pins are allowed',
    successDescription: 'RepoNewIssuePinsAllowed',
  })
  .input(z.object({ owner: z.string(), repo: z.string() }))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      all: z.stringbool().exactOptional(),
      'status-types': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      'subject-type': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['issue', 'pull', 'commit', 'repository'])),
        )
        .exactOptional(),
      since: z.iso.datetime({ offset: true }).exactOptional(),
      before: z.iso.datetime({ offset: true }).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(NotificationThreadSchema))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      all: z.string().exactOptional(),
      'status-types': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      'to-status': z.string().exactOptional(),
      last_read_at: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(z.array(NotificationThreadSchema))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      state: z.enum(['open', 'closed', 'all']).default('open').exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(ProjectSchema))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoProjectsId = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/projects/{id}',
    tags: ['repository'],
    summary: 'Get a project',
    successDescription: 'Project',
  })
  .input(z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }))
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
  .input(z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(ProjectColumnSchema))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      color: z
        .string()
        .meta({ description: 'Column color in 6-digit hex format, e.g. #FF0000' })
        .exactOptional(),
      title: z.string(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      column_id: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      column_id: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      column_id: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      column_id: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      column_id: z.coerce.bigint().pipe(z.int64()),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(IssueSchema))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      column_id: z.coerce.bigint().pipe(z.int64()),
      issue_id: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      column_id: z.coerce.bigint().pipe(z.int64()),
      issue_id: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      issue_id: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(ProjectWorkflowSchema))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      actions: ProjectWorkflowActionsSchema.exactOptional(),
      enabled: z.boolean().meta({ description: 'defaults to true' }).exactOptional(),
      event: z.string(),
      filters: ProjectWorkflowFiltersSchema.exactOptional(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      workflow_id: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      workflow_id: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      workflow_id: z.coerce.bigint().pipe(z.int64()),
      actions: ProjectWorkflowActionsSchema.exactOptional(),
      enabled: z.boolean().exactOptional(),
      filters: ProjectWorkflowFiltersSchema.exactOptional(),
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
      milestone: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      labels: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.coerce.bigint().pipe(z.int64())),
        )
        .exactOptional(),
      poster: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(PullRequestSchema))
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
  .input(z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }))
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
  .input(z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoPullsPinned = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/pulls/pinned',
    tags: ['repository'],
    summary: "List a repo's pinned pull requests",
    successDescription: 'PullRequestList',
  })
  .input(z.object({ owner: z.string(), repo: z.string() }))
  .output(z.array(PullRequestSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoPullsBaseHead = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/pulls/{base}/{head}',
    tags: ['repository'],
    summary: 'Get a pull request by base and head',
    successDescription: 'PullRequest',
  })
  .input(z.object({ owner: z.string(), repo: z.string(), base: z.string(), head: z.string() }))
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
    z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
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
      state: z.string().meta({ description: 'The new state for the pull request' }).exactOptional(),
      title: z.string().meta({ description: 'The new title for the pull request' }).exactOptional(),
      unset_due_date: z
        .boolean()
        .meta({ description: 'Whether to remove the current deadline' })
        .exactOptional(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      diffType: z.enum(['diff', 'patch']),
      binary: z.stringbool().exactOptional(),
    }),
  )
  .output(z.string())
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      body: z.string().exactOptional(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      verification: z.stringbool().exactOptional(),
      files: z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(CommitSchema))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      'skip-to': z.string().exactOptional(),
      whitespace: z.enum(['ignore-all', 'ignore-change', 'ignore-eol', 'show-all']).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(ChangedFileSchema))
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
    z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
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
    z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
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
    z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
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
    z.object({ owner: z.string(), repo: z.string(), index: z.coerce.bigint().pipe(z.int64()) }),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      reviewers: z.array(z.string()).exactOptional(),
      team_reviewers: z.array(z.string()).exactOptional(),
    }),
  )
  .output(z.array(PullReviewSchema))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      reviewers: z.array(z.string()).exactOptional(),
      team_reviewers: z.array(z.string()).exactOptional(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(PullReviewSchema))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      body: z.string().exactOptional(),
      comments: z.array(CreatePullReviewCommentSchema).exactOptional(),
      commit_id: z.string().exactOptional(),
      event: ReviewStateTypeSchema.exactOptional(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      body: z.string().exactOptional(),
      event: ReviewStateTypeSchema.exactOptional(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      body: z.string(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
    }),
  )
  .output(z.array(PullReviewCommentSchema))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
      message: z.string().exactOptional(),
      priors: z.boolean().exactOptional(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      id: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      index: z.coerce.bigint().pipe(z.int64()),
      style: z.enum(['merge', 'rebase']).exactOptional(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(PushMirrorSchema))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoPushMirrorsSync = os
  .route({
    method: 'POST',
    path: '/repos/{owner}/{repo}/push_mirrors-sync',
    tags: ['repository'],
    summary: 'Sync all push mirrored repository',
    successDescription: 'APIEmpty is an empty response',
  })
  .input(z.object({ owner: z.string(), repo: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoPushMirrorsName = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/push_mirrors/{name}',
    tags: ['repository'],
    summary: 'Get push mirror of the repository by remoteName',
    successDescription: 'PushMirror',
  })
  .input(z.object({ owner: z.string(), repo: z.string(), name: z.string() }))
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
  .input(z.object({ owner: z.string(), repo: z.string(), name: z.string() }))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      filepath: z.string(),
      ref: z.string().exactOptional(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      draft: z.stringbool().exactOptional(),
      'pre-release': z.stringbool().exactOptional(),
      tag_filter: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(ReleaseSchema))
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
      tag_message: z.string().meta({ description: 'The message for the git tag' }).exactOptional(),
      tag_name: z.string(),
      target_commitish: z
        .string()
        .meta({ description: 'The target commitish for the release' })
        .exactOptional(),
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
  .input(z.object({ owner: z.string(), repo: z.string() }))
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
  .input(z.object({ owner: z.string(), repo: z.string(), tag: z.string() }))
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
  .input(z.object({ owner: z.string(), repo: z.string(), tag: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoReleasesId = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/releases/{id}',
    tags: ['repository'],
    summary: 'Get a release',
    successDescription: 'Release',
  })
  .input(z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }))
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
  .input(z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoReleasesIdAssets = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/releases/{id}/assets',
    tags: ['repository'],
    summary: "List release's attachments",
    successDescription: 'AttachmentList',
  })
  .input(z.object({ owner: z.string(), repo: z.string(), id: z.coerce.bigint().pipe(z.int64()) }))
  .output(z.array(AttachmentSchema))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      name: z.string().exactOptional(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      attachment_id: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      attachment_id: z.coerce.bigint().pipe(z.int64()),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.coerce.bigint().pipe(z.int64()),
      attachment_id: z.coerce.bigint().pipe(z.int64()),
      name: z
        .string()
        .meta({ description: 'Name is the new filename for the attachment' })
        .exactOptional(),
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
  .input(z.object({ owner: z.string(), repo: z.string() }))
  .output(z.array(UserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoSigningKeyGpg = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/signing-key.gpg',
    tags: ['repository'],
    summary: 'Get signing-key.gpg for given repository',
    successDescription: 'GPG armored public key',
  })
  .input(z.object({ owner: z.string(), repo: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoSigningKeyPub = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/signing-key.pub',
    tags: ['repository'],
    summary: 'Get signing-key.pub for given repository',
    successDescription: 'ssh public key',
  })
  .input(z.object({ owner: z.string(), repo: z.string() }))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(UserSchema))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      sha: z.string(),
      sort: z
        .enum(['oldest', 'recentupdate', 'leastupdate', 'leastindex', 'highestindex'])
        .exactOptional(),
      state: z.enum(['pending', 'success', 'error', 'failure', 'warning']).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(CommitStatusSchema))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(UserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoSubscription = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/subscription',
    tags: ['repository'],
    summary: 'Check if the current user is watching a repo',
    successDescription: 'WatchInfo',
  })
  .input(z.object({ owner: z.string(), repo: z.string() }))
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
  .input(z.object({ owner: z.string(), repo: z.string() }))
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
  .input(z.object({ owner: z.string(), repo: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoTagProtections = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/tag_protections',
    tags: ['repository'],
    summary: 'List tag protections for a repository',
    successDescription: 'TagProtectionList',
  })
  .input(z.object({ owner: z.string(), repo: z.string() }))
  .output(z.array(TagProtectionSchema))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(TagSchema))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoTagsTag = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/tags/{tag}',
    tags: ['repository'],
    summary: 'Get the tag of a repository by tag name',
    successDescription: 'Tag',
  })
  .input(z.object({ owner: z.string(), repo: z.string(), tag: z.string() }))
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
  .input(z.object({ owner: z.string(), repo: z.string(), tag: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoTeams = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/teams',
    tags: ['repository'],
    summary: "List a repository's teams",
    successDescription: 'TeamList',
  })
  .input(z.object({ owner: z.string(), repo: z.string() }))
  .output(z.array(TeamSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoTeamsTeam = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/teams/{team}',
    tags: ['repository'],
    summary: 'Check if a team is assigned to a repository',
    successDescription: 'Team',
  })
  .input(z.object({ owner: z.string(), repo: z.string(), team: z.string() }))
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
  .input(z.object({ owner: z.string(), repo: z.string(), team: z.string() }))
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
  .input(z.object({ owner: z.string(), repo: z.string(), team: z.string() }))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      user: z.string().exactOptional(),
      since: z.iso.datetime({ offset: true }).exactOptional(),
      before: z.iso.datetime({ offset: true }).exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(TrackedTimeSchema))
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
  .input(z.object({ owner: z.string(), repo: z.string(), user: z.string() }))
  .output(z.array(TrackedTimeSchema))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      topics: z.array(z.string()).meta({ description: 'list of topic names' }).exactOptional(),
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
  .input(z.object({ owner: z.string(), repo: z.string(), topic: z.string() }))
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
  .input(z.object({ owner: z.string(), repo: z.string(), topic: z.string() }))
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
  .input(z.object({ owner: z.string(), repo: z.string() }))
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
  .input(z.object({ owner: z.string(), repo: z.string() }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoWikiPagePageName = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/wiki/page/{pageName}',
    tags: ['repository'],
    summary: 'Get a wiki page',
    successDescription: 'WikiPage',
  })
  .input(z.object({ owner: z.string(), repo: z.string(), pageName: z.string() }))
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
  .input(z.object({ owner: z.string(), repo: z.string(), pageName: z.string() }))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(WikiPageMetaDataSchema))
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
    z.object({
      owner: z.string(),
      repo: z.string(),
      pageName: z.string(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
      labels: z.boolean().meta({ description: 'include labels in template repo' }).exactOptional(),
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
      topics: z.boolean().meta({ description: 'include topics in template repo' }).exactOptional(),
      webhooks: z
        .boolean()
        .meta({ description: 'include webhooks in template repo' })
        .exactOptional(),
    }),
  )
  .output(RepositorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

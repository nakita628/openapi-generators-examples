import { os } from '@orpc/server'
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

export const getReposIssuesSearch = os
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
  .output(v.array(IssueSchema))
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
  .input(v.object({ owner: v.string(), repo: v.string() }))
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
  .input(v.object({ owner: v.string(), repo: v.string() }))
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
          v.description('enable prune - remove obsolete remote-tracking references when mirroring'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoActionsArtifacts = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/actions/artifacts',
    tags: ['repository'],
    summary: 'Lists all artifacts for a repository',
    successDescription: 'ArtifactsList',
  })
  .input(v.object({ owner: v.string(), repo: v.string(), name: v.optional(v.string()) }))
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
  .input(v.object({ owner: v.string(), repo: v.string(), artifact_id: v.string() }))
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
  .input(v.object({ owner: v.string(), repo: v.string(), artifact_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoActionsArtifactsArtifactIdZip = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/actions/artifacts/{artifact_id}/zip',
    tags: ['repository'],
    summary: 'Downloads a specific artifact for a workflow run redirects to blob url',
  })
  .input(v.object({ owner: v.string(), repo: v.string(), artifact_id: v.string() }))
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
  .input(v.object({ owner: v.string(), repo: v.string(), job_id: v.string() }))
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
  .input(v.object({ owner: v.string(), repo: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoActionsRunnersRunnerId = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/actions/runners/{runner_id}',
    tags: ['repository'],
    summary: 'Get a repo-level runner',
    successDescription: 'Runner',
  })
  .input(v.object({ owner: v.string(), repo: v.string(), runner_id: v.string() }))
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
  .input(v.object({ owner: v.string(), repo: v.string(), runner_id: v.string() }))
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
    v.object({ owner: v.string(), repo: v.string(), runner_id: v.string(), disabled: v.boolean() }),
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
  .output(v.array(SecretSchema))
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
  .input(v.object({ owner: v.string(), repo: v.string(), secretname: v.string() }))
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
  .output(v.array(ActionVariableSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoActionsVariablesVariablename = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/actions/variables/{variablename}',
    tags: ['repository'],
    summary: 'Get a repo-level variable',
    successDescription: 'ActionVariable',
  })
  .input(v.object({ owner: v.string(), repo: v.string(), variablename: v.string() }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReposOwnerRepoActionsVariablesVariablename = os
  .route({
    method: 'DELETE',
    path: '/repos/{owner}/{repo}/actions/variables/{variablename}',
    tags: ['repository'],
    summary: 'Delete a repo-level variable',
    successDescription: 'ActionVariable',
  })
  .input(v.object({ owner: v.string(), repo: v.string(), variablename: v.string() }))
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
  .input(v.object({ owner: v.string(), repo: v.string() }))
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
  .input(v.object({ owner: v.string(), repo: v.string(), workflow_id: v.string() }))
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
  .input(v.object({ owner: v.string(), repo: v.string(), workflow_id: v.string() }))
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
  .input(v.object({ owner: v.string(), repo: v.string(), workflow_id: v.string() }))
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
  .output(v.array(ActivitySchema))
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
  .input(v.object({ owner: v.string(), repo: v.string() }))
  .output(v.array(UserSchema))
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
  .input(v.object({ owner: v.string(), repo: v.string(), assignee: v.string() }))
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
    v.object({
      owner: v.string(),
      repo: v.string(),
      image: v.optional(v.pipe(v.string(), v.description('image must be base64 encoded'))),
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
  .input(v.object({ owner: v.string(), repo: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoBranchProtections = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/branch_protections',
    tags: ['repository'],
    summary: 'List branch protections for a repository',
    successDescription: 'BranchProtectionList',
  })
  .input(v.object({ owner: v.string(), repo: v.string() }))
  .output(v.array(BranchProtectionSchema))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoBranchProtectionsName = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/branch_protections/{name}',
    tags: ['repository'],
    summary: 'Get a specific branch protection for the repository',
    successDescription: 'BranchProtection',
  })
  .input(v.object({ owner: v.string(), repo: v.string(), name: v.string() }))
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
  .input(v.object({ owner: v.string(), repo: v.string(), name: v.string() }))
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
  .output(v.array(BranchSchema))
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
  .input(v.object({ owner: v.string(), repo: v.string(), branch: v.string() }))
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
    v.object({
      owner: v.string(),
      repo: v.string(),
      branch: v.string(),
      force: v.optional(
        v.pipe(v.boolean(), v.description('Force update even if the change is not a fast-forward')),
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
  .input(v.object({ owner: v.string(), repo: v.string(), branch: v.string() }))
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
    v.object({
      owner: v.string(),
      repo: v.string(),
      branch: v.string(),
      name: v.pipe(v.string(), v.description('New branch name')),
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
  .output(v.array(UserSchema))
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
  .input(v.object({ owner: v.string(), repo: v.string(), collaborator: v.string() }))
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
  .input(v.object({ owner: v.string(), repo: v.string(), collaborator: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoCollaboratorsCollaboratorPermission = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/collaborators/{collaborator}/permission',
    tags: ['repository'],
    summary: 'Get repository permissions for a user',
    successDescription: 'RepoCollaboratorPermission',
  })
  .input(v.object({ owner: v.string(), repo: v.string(), collaborator: v.string() }))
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
  .output(v.array(CommitSchema))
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
  .output(v.array(CommitStatusSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoCommitsShaPull = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/commits/{sha}/pull',
    tags: ['repository'],
    summary: 'Get the merged pull request of the commit',
    successDescription: 'PullRequest',
  })
  .input(v.object({ owner: v.string(), repo: v.string(), sha: v.string() }))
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
  .input(v.object({ owner: v.string(), repo: v.string(), ref: v.optional(v.string()) }))
  .output(v.array(ContentsResponseSchema))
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
    v.object({
      owner: v.string(),
      repo: v.string(),
      filepath: v.string(),
      ref: v.optional(v.string()),
      includes: v.optional(v.string()),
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
    v.object({
      owner: v.string(),
      repo: v.string(),
      filepath: v.string(),
      ref: v.optional(v.string()),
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
    v.object({
      owner: v.string(),
      repo: v.string(),
      filepath: v.string(),
      ref: v.optional(v.string()),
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
    v.object({
      owner: v.string(),
      repo: v.string(),
      ref: v.optional(v.string()),
      body: v.string(),
    }),
  )
  .output(v.array(ContentsResponseSchema))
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
  .output(v.array(RepositorySchema))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoGitBlobsSha = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/git/blobs/{sha}',
    tags: ['repository'],
    summary: 'Gets the blob of a repository.',
    successDescription: 'GitBlobResponse',
  })
  .input(v.object({ owner: v.string(), repo: v.string(), sha: v.string() }))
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
    v.object({
      owner: v.string(),
      repo: v.string(),
      sha: v.string(),
      diffType: v.picklist(['diff', 'patch']),
    }),
  )
  .output(v.string())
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
  .input(v.object({ owner: v.string(), repo: v.string() }))
  .output(v.array(ReferenceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoGitRefsRef = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/git/refs/{ref}',
    tags: ['repository'],
    summary: "Get specified ref or filtered repository's refs",
    successDescription: 'ReferenceList',
  })
  .input(v.object({ owner: v.string(), repo: v.string(), ref: v.string() }))
  .output(v.array(ReferenceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoGitTagsSha = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/git/tags/{sha}',
    tags: ['repository'],
    summary: 'Gets the tag object of an annotated tag (not lightweight tags)',
    successDescription: 'AnnotatedTag',
  })
  .input(v.object({ owner: v.string(), repo: v.string(), sha: v.string() }))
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
  .output(v.array(HookSchema))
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
        v.pipe(v.array(v.string()), v.description('List of events that will trigger this webhook')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoHooksGit = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/hooks/git',
    tags: ['repository'],
    summary: 'List the Git hooks in a repository',
    successDescription: 'GitHookList',
  })
  .input(v.object({ owner: v.string(), repo: v.string() }))
  .output(v.array(GitHookSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoHooksGitId = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/hooks/git/{id}',
    tags: ['repository'],
    summary: 'Get a Git hook',
    successDescription: 'GitHook',
  })
  .input(v.object({ owner: v.string(), repo: v.string(), id: v.string() }))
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
  .input(v.object({ owner: v.string(), repo: v.string(), id: v.string() }))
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
  .output(v.array(HookDeliverySchema))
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
  .input(v.object({ owner: v.string(), repo: v.string() }))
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
  .input(v.object({ owner: v.string(), repo: v.string() }))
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
  .input(v.object({ owner: v.string(), repo: v.string() }))
  .output(v.array(IssueTemplateSchema))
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
  .output(v.array(IssueSchema))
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
  .output(v.array(CommentSchema))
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
  .output(v.array(AttachmentSchema))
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
  .output(v.array(ReactionSchema))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoIssuesPinned = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/issues/pinned',
    tags: ['repository'],
    summary: "List a repo's pinned issues",
    successDescription: 'IssueList',
  })
  .input(v.object({ owner: v.string(), repo: v.string() }))
  .output(v.array(IssueSchema))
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
  .output(v.array(AttachmentSchema))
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
  .output(v.array(IssueSchema))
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
  .input(v.object({ owner: v.string(), repo: v.string(), index: v.string() }))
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
  .input(v.object({ owner: v.string(), repo: v.string(), index: v.string() }))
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
  .output(v.array(CommentSchema))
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
  .output(v.array(IssueSchema))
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
  .input(v.object({ owner: v.string(), repo: v.string(), index: v.string() }))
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
  .input(v.object({ owner: v.string(), repo: v.string(), index: v.string() }))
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
  .output(v.array(LabelSchema))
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
  .output(v.array(LabelSchema))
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
  .output(v.array(LabelSchema))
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
  .output(v.array(ReactionSchema))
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
  .output(v.array(UserSchema))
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
  .output(v.array(TimelineCommentSchema))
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
  .output(v.array(TrackedTimeSchema))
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
          v.description('username of the user who spent the time working on the issue (optional)'),
        ),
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
  .output(v.array(DeployKeySchema))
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
  .output(v.array(LabelSchema))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoLabelsId = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/labels/{id}',
    tags: ['issue'],
    summary: 'Get a single label',
    successDescription: 'Label',
  })
  .input(v.object({ owner: v.string(), repo: v.string(), id: v.string() }))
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
  .input(v.object({ owner: v.string(), repo: v.string(), id: v.string() }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoLanguages = os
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
  .input(v.object({ owner: v.string(), repo: v.string() }))
  .output(v.array(v.string()))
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
    v.object({
      owner: v.string(),
      repo: v.string(),
      filepath: v.string(),
      ref: v.optional(v.string()),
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
  .output(v.array(MergeQueueEntrySchema))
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
  .input(v.object({ owner: v.string(), repo: v.string(), branch: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoMergeUpstream = os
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
  .output(v.array(MilestoneSchema))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoMilestonesId = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/milestones/{id}',
    tags: ['issue'],
    summary: 'Get a milestone',
    successDescription: 'Milestone',
  })
  .input(v.object({ owner: v.string(), repo: v.string(), id: v.string() }))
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
  .input(v.object({ owner: v.string(), repo: v.string(), id: v.string() }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoMirrorSync = os
  .route({
    method: 'POST',
    path: '/repos/{owner}/{repo}/mirror-sync',
    tags: ['repository'],
    summary: 'Sync a mirrored repository',
    successDescription: 'APIEmpty is an empty response',
  })
  .input(v.object({ owner: v.string(), repo: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoNewPinAllowed = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/new_pin_allowed',
    tags: ['repository'],
    summary: 'Returns if new Issue Pins are allowed',
    successDescription: 'RepoNewIssuePinsAllowed',
  })
  .input(v.object({ owner: v.string(), repo: v.string() }))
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
  .output(v.array(NotificationThreadSchema))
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
  .output(v.array(NotificationThreadSchema))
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
  .output(v.array(ProjectSchema))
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
    v.object({
      owner: v.string(),
      repo: v.string(),
      card_type: v.optional(
        v.pipe(v.string(), v.description('Card type: "text_only" or "images_and_text"')),
      ),
      description: v.optional(v.string()),
      template_type: v.optional(
        v.pipe(v.string(), v.description('Template type: "none", "basic_kanban" or "bug_triage"')),
      ),
      title: v.string(),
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
  .output(v.array(ProjectColumnSchema))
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
  .output(v.array(IssueSchema))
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
  .output(v.array(ProjectWorkflowSchema))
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
  .output(v.array(PullRequestSchema))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoPullsPinned = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/pulls/pinned',
    tags: ['repository'],
    summary: "List a repo's pinned pull requests",
    successDescription: 'PullRequestList',
  })
  .input(v.object({ owner: v.string(), repo: v.string() }))
  .output(v.array(PullRequestSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoPullsBaseHead = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/pulls/{base}/{head}',
    tags: ['repository'],
    summary: 'Get a pull request by base and head',
    successDescription: 'PullRequest',
  })
  .input(v.object({ owner: v.string(), repo: v.string(), base: v.string(), head: v.string() }))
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
      assignee: v.optional(v.pipe(v.string(), v.description('The new primary assignee username'))),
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
  .output(v.string())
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
  .output(v.array(CommitSchema))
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
      whitespace: v.optional(v.picklist(['ignore-all', 'ignore-change', 'ignore-eol', 'show-all'])),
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
  .output(v.array(ChangedFileSchema))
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
  .output(v.array(PullReviewSchema))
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
  .output(v.array(PullReviewSchema))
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
  .output(v.array(PullReviewCommentSchema))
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
  .output(v.array(PushMirrorSchema))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReposOwnerRepoPushMirrorsSync = os
  .route({
    method: 'POST',
    path: '/repos/{owner}/{repo}/push_mirrors-sync',
    tags: ['repository'],
    summary: 'Sync all push mirrored repository',
    successDescription: 'APIEmpty is an empty response',
  })
  .input(v.object({ owner: v.string(), repo: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoPushMirrorsName = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/push_mirrors/{name}',
    tags: ['repository'],
    summary: 'Get push mirror of the repository by remoteName',
    successDescription: 'PushMirror',
  })
  .input(v.object({ owner: v.string(), repo: v.string(), name: v.string() }))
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
  .input(v.object({ owner: v.string(), repo: v.string(), name: v.string() }))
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
    v.object({
      owner: v.string(),
      repo: v.string(),
      filepath: v.string(),
      ref: v.optional(v.string()),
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
  .output(v.array(ReleaseSchema))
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
  .input(v.object({ owner: v.string(), repo: v.string() }))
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
  .input(v.object({ owner: v.string(), repo: v.string(), tag: v.string() }))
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
  .input(v.object({ owner: v.string(), repo: v.string(), tag: v.string() }))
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
  .output(v.array(AttachmentSchema))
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
  .input(v.object({ owner: v.string(), repo: v.string() }))
  .output(v.array(UserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoSigningKeyGpg = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/signing-key.gpg',
    tags: ['repository'],
    summary: 'Get signing-key.gpg for given repository',
    successDescription: 'GPG armored public key',
  })
  .input(v.object({ owner: v.string(), repo: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoSigningKeyPub = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/signing-key.pub',
    tags: ['repository'],
    summary: 'Get signing-key.pub for given repository',
    successDescription: 'ssh public key',
  })
  .input(v.object({ owner: v.string(), repo: v.string() }))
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
  .output(v.array(UserSchema))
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
  .output(v.array(CommitStatusSchema))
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
        v.pipe(v.string(), v.description('Description provides a brief description of the status')),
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
  .output(v.array(UserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoSubscription = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/subscription',
    tags: ['repository'],
    summary: 'Check if the current user is watching a repo',
    successDescription: 'WatchInfo',
  })
  .input(v.object({ owner: v.string(), repo: v.string() }))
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
  .input(v.object({ owner: v.string(), repo: v.string() }))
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
  .input(v.object({ owner: v.string(), repo: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoTagProtections = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/tag_protections',
    tags: ['repository'],
    summary: 'List tag protections for a repository',
    successDescription: 'TagProtectionList',
  })
  .input(v.object({ owner: v.string(), repo: v.string() }))
  .output(v.array(TagProtectionSchema))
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
  .output(v.array(TagSchema))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoTagsTag = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/tags/{tag}',
    tags: ['repository'],
    summary: 'Get the tag of a repository by tag name',
    successDescription: 'Tag',
  })
  .input(v.object({ owner: v.string(), repo: v.string(), tag: v.string() }))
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
  .input(v.object({ owner: v.string(), repo: v.string(), tag: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoTeams = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/teams',
    tags: ['repository'],
    summary: "List a repository's teams",
    successDescription: 'TeamList',
  })
  .input(v.object({ owner: v.string(), repo: v.string() }))
  .output(v.array(TeamSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoTeamsTeam = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/teams/{team}',
    tags: ['repository'],
    summary: 'Check if a team is assigned to a repository',
    successDescription: 'Team',
  })
  .input(v.object({ owner: v.string(), repo: v.string(), team: v.string() }))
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
  .input(v.object({ owner: v.string(), repo: v.string(), team: v.string() }))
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
  .input(v.object({ owner: v.string(), repo: v.string(), team: v.string() }))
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
  .output(v.array(TrackedTimeSchema))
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
  .input(v.object({ owner: v.string(), repo: v.string(), user: v.string() }))
  .output(v.array(TrackedTimeSchema))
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
    v.object({
      owner: v.string(),
      repo: v.string(),
      topics: v.optional(v.pipe(v.array(v.string()), v.description('list of topic names'))),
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
  .input(v.object({ owner: v.string(), repo: v.string(), topic: v.string() }))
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
  .input(v.object({ owner: v.string(), repo: v.string(), topic: v.string() }))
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
  .input(v.object({ owner: v.string(), repo: v.string() }))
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
  .input(v.object({ owner: v.string(), repo: v.string() }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReposOwnerRepoWikiPagePageName = os
  .route({
    method: 'GET',
    path: '/repos/{owner}/{repo}/wiki/page/{pageName}',
    tags: ['repository'],
    summary: 'Get a wiki page',
    successDescription: 'WikiPage',
  })
  .input(v.object({ owner: v.string(), repo: v.string(), pageName: v.string() }))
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
  .input(v.object({ owner: v.string(), repo: v.string(), pageName: v.string() }))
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
  .output(v.array(WikiPageMetaDataSchema))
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
    v.object({
      template_owner: v.string(),
      template_repo: v.string(),
      avatar: v.optional(v.pipe(v.boolean(), v.description('include avatar of the template repo'))),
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
      private: v.optional(v.pipe(v.boolean(), v.description('Whether the repository is private'))),
      protected_branch: v.optional(
        v.pipe(v.boolean(), v.description('include protected branches in template repo')),
      ),
      topics: v.optional(v.pipe(v.boolean(), v.description('include topics in template repo'))),
      webhooks: v.optional(v.pipe(v.boolean(), v.description('include webhooks in template repo'))),
    }),
  )
  .output(RepositorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

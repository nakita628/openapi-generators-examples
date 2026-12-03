import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ActionRunListSchema,
  ActionRunSchema,
  BranchProtectionRuleSchema,
  CommitCreationSchema,
  CommitListSchema,
  CommitOverridesSchema,
  CommitSchema,
  DiffListSchema,
  FindMergeBaseResultSchema,
  GarbageCollectionPrepareResponseSchema,
  GarbageCollectionRuleSchema,
  GarbageCollectionRulesSchema,
  HookRunListSchema,
  ImportCreationResponseSchema,
  ImportLocationSchema,
  ImportStatusSchema,
  MergeResultSchema,
  ObjectErrorListSchema,
  ObjectStatsListSchema,
  ObjectStatsSchema,
  ObjectUserMetadataSchema,
  PrepareGCUncommittedResponseSchema,
  PrepareGarbageCollectionCommitsStatusSchema,
  PresignMultipartUploadSchema,
  PullRequestCreationResponseSchema,
  PullRequestSchema,
  PullRequestsListSchema,
  RefListSchema,
  RefSchema,
  RefsDumpSchema,
  RepositoryDumpStatusSchema,
  RepositoryListSchema,
  RepositoryMetadataSchema,
  RepositoryRestoreStatusSchema,
  RepositorySchema,
  StagingLocationSchema,
  StorageURISchema,
  TaskCreationSchema,
  TaskInfoSchema,
  UnderlyingObjectPropertiesSchema,
  UploadPartSchema,
  UploadToSchema,
} from '../components'

export const getRepositories = os
  .route({
    method: 'GET',
    path: '/repositories',
    tags: ['repositories'],
    summary: 'list repositories',
    successDescription: 'repository list',
  })
  .input(
    z.object({
      prefix: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      amount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(-1).max(1000),
        )
        .default(100)
        .exactOptional(),
      search: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(RepositoryListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRepositories = os
  .route({
    method: 'POST',
    path: '/repositories',
    tags: ['repositories'],
    summary: 'create repository',
    successStatus: 201,
    successDescription: 'repository',
  })
  .input(
    z.object({
      bare: z.stringbool().default(false).exactOptional(),
      name: z.string().regex(/^[a-z0-9][a-z0-9-]{2,62}$/),
      storage_id: z
        .string()
        .meta({ description: 'Unique identifier of the underlying data store. *EXPERIMENTAL*' })
        .exactOptional(),
      storage_namespace: z
        .string()
        .regex(/^(s3|gs|https?|mem|local|transient):\/\/.*$/)
        .meta({
          description:
            'Filesystem URI to store the underlying data in (e.g. "s3://my-bucket/some/path/")',
          examples: ['s3://example-bucket/'],
        }),
      default_branch: z
        .string()
        .meta({ examples: ['main'] })
        .exactOptional(),
      sample_data: z
        .boolean()
        .default(false)
        .meta({ examples: [true] })
        .exactOptional(),
      read_only: z
        .boolean()
        .default(false)
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .output(RepositorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepository = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}',
    tags: ['repositories'],
    summary: 'get repository',
    successDescription: 'repository',
  })
  .input(z.object({ repository: z.string() }))
  .output(RepositorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRepositoriesRepository = os
  .route({
    method: 'DELETE',
    path: '/repositories/{repository}',
    tags: ['repositories'],
    summary: 'delete repository',
    successStatus: 204,
    successDescription: 'repository deleted successfully',
  })
  .input(z.object({ repository: z.string(), force: z.stringbool().default(false).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositoryMetadata = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/metadata',
    tags: ['repositories'],
    summary: 'get repository metadata',
    successDescription: 'repository metadata',
  })
  .input(z.object({ repository: z.string() }))
  .output(RepositoryMetadataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRepositoriesRepositoryMetadata = os
  .route({
    method: 'POST',
    path: '/repositories/{repository}/metadata',
    tags: ['internal'],
    summary: 'set repository metadata',
    description:
      'Set repository metadata. This will only add or update the provided keys, and will not remove any existing keys.\n',
    successStatus: 204,
    successDescription: 'repository metadata set successfully',
  })
  .input(z.object({ repository: z.string(), metadata: z.record(z.string(), z.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRepositoriesRepositoryMetadata = os
  .route({
    method: 'DELETE',
    path: '/repositories/{repository}/metadata',
    tags: ['internal'],
    summary: 'delete repository metadata',
    description: "Delete specified keys from the repository's metadata.\n",
    successStatus: 204,
    successDescription: 'repository metadata keys deleted successfully',
  })
  .input(
    z.object({
      repository: z.string(),
      keys: z.array(z.string().meta({ description: 'metadata key' })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositorySettingsGcRules = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/settings/gc_rules',
    tags: ['repositories'],
    summary: 'get repository GC rules',
    successDescription: 'repository GC rules',
  })
  .input(z.object({ repository: z.string() }))
  .output(GarbageCollectionRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRepositoriesRepositorySettingsGcRules = os
  .route({
    method: 'PUT',
    path: '/repositories/{repository}/settings/gc_rules',
    tags: ['repositories'],
    successStatus: 204,
    successDescription: 'set garbage collection rules successfully',
  })
  .input(
    z.object({
      repository: z.string(),
      default_retention_days: z.int(),
      branches: z.array(GarbageCollectionRuleSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRepositoriesRepositorySettingsGcRules = os
  .route({
    method: 'DELETE',
    path: '/repositories/{repository}/settings/gc_rules',
    tags: ['repositories'],
    successStatus: 204,
    successDescription: 'deleted garbage collection rules successfully',
  })
  .input(z.object({ repository: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositorySettingsBranchProtection = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/settings/branch_protection',
    tags: ['repositories'],
    summary: 'get branch protection rules',
    successDescription: 'branch protection rules',
  })
  .input(z.object({ repository: z.string() }))
  .output(z.array(BranchProtectionRuleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRepositoriesRepositorySettingsBranchProtection = os
  .route({
    method: 'PUT',
    path: '/repositories/{repository}/settings/branch_protection',
    tags: ['repositories'],
    successStatus: 204,
    successDescription: 'branch protection rule created successfully',
  })
  .input(z.object({ repository: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRepositoriesRepositoryRefsDump = os
  .route({
    method: 'PUT',
    path: '/repositories/{repository}/refs/dump',
    tags: ['internal'],
    summary:
      'Dump repository refs (tags, commits, branches) to object store\nDeprecated: a new API will introduce long running operations\n',
    successStatus: 201,
    successDescription: 'refs dump',
  })
  .input(z.object({ repository: z.string() }))
  .output(RefsDumpSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRepositoriesRepositoryRefsRestore = os
  .route({
    method: 'PUT',
    path: '/repositories/{repository}/refs/restore',
    tags: ['internal'],
    summary:
      'Restore repository refs (tags, commits, branches) from object store.\nDeprecated: a new API will introduce long running operations\n',
    successDescription: 'refs successfully loaded',
  })
  .input(
    z.object({
      repository: z.string(),
      commits_meta_range_id: z.string(),
      tags_meta_range_id: z.string(),
      branches_meta_range_id: z.string(),
      force: z.boolean().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositoryDump = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/dump',
    tags: ['repositories'],
    summary: 'Status of a repository dump task',
    successDescription: 'dump task status',
  })
  .input(z.object({ repository: z.string(), task_id: z.string() }))
  .output(RepositoryDumpStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRepositoriesRepositoryDump = os
  .route({
    method: 'POST',
    path: '/repositories/{repository}/dump',
    tags: ['repositories'],
    summary:
      'Backup the repository metadata (tags, commits, branches) and save the backup to the object store.',
    successStatus: 202,
    successDescription: 'dump task information',
  })
  .input(z.object({ repository: z.string() }))
  .output(TaskInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositoryRestore = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/restore',
    tags: ['repositories'],
    summary: 'Status of a restore request',
    successDescription: 'restore task status',
  })
  .input(z.object({ repository: z.string(), task_id: z.string() }))
  .output(RepositoryRestoreStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRepositoriesRepositoryRestore = os
  .route({
    method: 'POST',
    path: '/repositories/{repository}/restore',
    tags: ['repositories'],
    summary: 'Restore repository from a dump in the object store',
    successStatus: 202,
    successDescription: 'restore task created',
  })
  .input(
    z.object({
      repository: z.string(),
      commits_meta_range_id: z.string(),
      tags_meta_range_id: z.string(),
      branches_meta_range_id: z.string(),
      force: z.boolean().default(false).exactOptional(),
    }),
  )
  .output(TaskInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositoryTags = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/tags',
    tags: ['tags'],
    summary: 'list tags',
    successDescription: 'tag list',
  })
  .input(
    z.object({
      repository: z.string(),
      prefix: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      amount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(-1).max(1000),
        )
        .default(100)
        .exactOptional(),
    }),
  )
  .output(RefListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRepositoriesRepositoryTags = os
  .route({
    method: 'POST',
    path: '/repositories/{repository}/tags',
    tags: ['tags'],
    summary: 'create tag',
    successStatus: 201,
    successDescription: 'tag',
  })
  .input(
    z.object({
      repository: z.string(),
      id: z.string().meta({ description: 'ID of tag to create' }),
      ref: z.string().meta({ description: 'the commit to tag' }),
      force: z.boolean().default(false).exactOptional(),
    }),
  )
  .output(RefSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositoryTagsTag = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/tags/{tag}',
    tags: ['tags'],
    summary: 'get tag',
    successDescription: 'tag',
  })
  .input(z.object({ repository: z.string(), tag: z.string() }))
  .output(RefSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRepositoriesRepositoryTagsTag = os
  .route({
    method: 'DELETE',
    path: '/repositories/{repository}/tags/{tag}',
    tags: ['tags'],
    summary: 'delete tag',
    successStatus: 204,
    successDescription: 'tag deleted successfully',
  })
  .input(
    z.object({ repository: z.string(), tag: z.string(), force: z.stringbool().exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositoryBranches = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/branches',
    tags: ['branches'],
    summary: 'list branches',
    successDescription: 'branch list',
  })
  .input(
    z.object({
      repository: z.string(),
      prefix: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      amount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(-1).max(1000),
        )
        .default(100)
        .exactOptional(),
      show_hidden: z
        .stringbool()
        .default(false)
        .meta({
          description: 'When set - list all branches including hidden branches. *EXPERIMENTAL*',
        })
        .exactOptional(),
    }),
  )
  .output(RefListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRepositoriesRepositoryBranches = os
  .route({
    method: 'POST',
    path: '/repositories/{repository}/branches',
    tags: ['branches'],
    summary: 'create branch',
    successStatus: 201,
    successDescription: 'reference',
  })
  .input(
    z.object({
      repository: z.string(),
      name: z.string(),
      source: z.string(),
      force: z.boolean().default(false).exactOptional(),
      hidden: z
        .boolean()
        .default(false)
        .meta({
          description:
            'When set, branch will not show up when listing branches by default. *EXPERIMENTAL*',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositoryRefsRefCommits = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/refs/{ref}/commits',
    tags: ['refs'],
    summary: 'get commit log from ref. If both objects and prefixes are empty, return all commits.',
    successDescription: 'commit log',
  })
  .input(
    z.object({
      repository: z.string(),
      ref: z.string(),
      after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      amount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(-1).max(1000),
        )
        .default(100)
        .exactOptional(),
      objects: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      prefixes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      limit: z.stringbool().exactOptional(),
      first_parent: z.stringbool().exactOptional(),
      since: z
        .preprocess((val) => (val === '' ? undefined : val), z.iso.datetime({ offset: true }))
        .exactOptional(),
      stop_at: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(CommitListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRepositoriesRepositoryBranchesBranchCommits = os
  .route({
    method: 'POST',
    path: '/repositories/{repository}/branches/{branch}/commits',
    tags: ['commits'],
    summary: 'create commit',
    successStatus: 201,
    successDescription: 'commit',
  })
  .input(
    z.object({
      repository: z.string(),
      branch: z.string(),
      source_metarange: z.string().exactOptional(),
      message: z.string(),
      metadata: z.record(z.string(), z.string()).exactOptional(),
      date: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description: 'set date to override creation date in the commit (Unix Epoch in seconds)',
        })
        .exactOptional(),
      allow_empty: z
        .boolean()
        .default(false)
        .meta({ description: 'sets whether a commit can contain no changes' })
        .exactOptional(),
      force: z.boolean().default(false).exactOptional(),
    }),
  )
  .output(CommitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRepositoriesRepositoryCommits = os
  .route({
    method: 'POST',
    path: '/repositories/{repository}/commits',
    tags: ['internal'],
    summary: 'create commit record',
    successStatus: 204,
    successDescription: 'commit record created',
  })
  .input(
    z.object({
      repository: z.string(),
      commit_id: z.string().meta({ description: 'id of the commit record' }),
      version: z.int().min(0).max(1).meta({ description: 'version of the commit record' }),
      committer: z.string().meta({ description: 'committer of the commit record' }),
      message: z.string().meta({ description: 'message of the commit record' }),
      metarange_id: z.string().meta({ description: 'metarange_id of the commit record' }),
      creation_date: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Unix Epoch in seconds' }),
      parents: z.array(z.string()).meta({ description: 'parents of the commit record' }),
      metadata: z
        .record(z.string(), z.string())
        .meta({ description: 'metadata of the commit record' })
        .exactOptional(),
      generation: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'generation of the commit record' }),
      force: z.boolean().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositoryBranchesBranch = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/branches/{branch}',
    tags: ['branches'],
    summary: 'get branch',
    successDescription: 'branch',
  })
  .input(z.object({ repository: z.string(), branch: z.string() }))
  .output(RefSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRepositoriesRepositoryBranchesBranch = os
  .route({
    method: 'PUT',
    path: '/repositories/{repository}/branches/{branch}',
    tags: ['branches'],
    summary: 'reset branch',
    successStatus: 204,
    successDescription: 'reset successful',
  })
  .input(
    z.object({
      repository: z.string(),
      branch: z.string(),
      type: z
        .enum(['object', 'common_prefix', 'reset'])
        .meta({ description: 'What to reset according to path.' }),
      path: z.string().exactOptional(),
      force: z.boolean().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRepositoriesRepositoryBranchesBranch = os
  .route({
    method: 'DELETE',
    path: '/repositories/{repository}/branches/{branch}',
    tags: ['branches'],
    summary: 'delete branch',
    successStatus: 204,
    successDescription: 'branch deleted successfully',
  })
  .input(
    z.object({
      repository: z.string(),
      branch: z.string(),
      force: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRepositoriesRepositoryBranchesBranchHardReset = os
  .route({
    method: 'PUT',
    path: '/repositories/{repository}/branches/{branch}/hard_reset',
    tags: ['experimental'],
    summary: 'hard reset branch',
    description: 'Relocate branch to refer to ref.  Branch must not contain uncommitted data.',
    successStatus: 204,
    successDescription: 'reset successful',
  })
  .input(
    z.object({
      repository: z.string(),
      branch: z.string(),
      ref: z.string(),
      force: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRepositoriesRepositoryBranchesBranchRevert = os
  .route({
    method: 'POST',
    path: '/repositories/{repository}/branches/{branch}/revert',
    tags: ['branches'],
    summary: 'revert',
    successStatus: 204,
    successDescription: 'revert successful',
  })
  .input(
    z.object({
      repository: z.string(),
      branch: z.string(),
      ref: z.string().meta({ description: 'the commit to revert, given by a ref' }),
      commit_overrides: CommitOverridesSchema.exactOptional(),
      parent_number: z
        .int()
        .meta({
          description:
            'when reverting a merge commit, the parent number (starting from 1) relative to which to perform the revert.',
        }),
      force: z.boolean().default(false).exactOptional(),
      allow_empty: z
        .boolean()
        .default(false)
        .meta({ description: 'allow empty commit (revert without changes)' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRepositoriesRepositoryBranchesBranchCherryPick = os
  .route({
    method: 'POST',
    path: '/repositories/{repository}/branches/{branch}/cherry-pick',
    tags: ['branches'],
    summary: 'Replay the changes from the given commit on the branch',
    successStatus: 201,
    successDescription: 'the cherry-pick commit',
  })
  .input(
    z.object({
      repository: z.string(),
      branch: z.string(),
      ref: z.string().meta({ description: 'the commit to cherry-pick, given by a ref' }),
      parent_number: z
        .int()
        .meta({
          description:
            'When cherry-picking a merge commit, the parent number (starting from 1) with which to perform the diff.\nThe default branch is parent 1.\n',
        })
        .exactOptional(),
      commit_overrides: CommitOverridesSchema.exactOptional(),
      force: z.boolean().default(false).exactOptional(),
    }),
  )
  .output(CommitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositoryRefsSourceRefMergeDestinationBranch = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/refs/{sourceRef}/merge/{destinationBranch}',
    tags: ['refs'],
    summary: 'find the merge base for 2 references',
    successDescription: 'Found the merge base',
  })
  .input(z.object({ repository: z.string(), sourceRef: z.string(), destinationBranch: z.string() }))
  .output(FindMergeBaseResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRepositoriesRepositoryRefsSourceRefMergeDestinationBranch = os
  .route({
    method: 'POST',
    path: '/repositories/{repository}/refs/{sourceRef}/merge/{destinationBranch}',
    tags: ['refs'],
    summary: 'merge references',
    successDescription: 'merge completed',
  })
  .input(
    z.object({
      repository: z.string(),
      sourceRef: z.string(),
      destinationBranch: z.string(),
      message: z.string().exactOptional(),
      metadata: z.record(z.string(), z.string()).exactOptional(),
      strategy: z
        .string()
        .meta({
          description:
            "In case of a merge conflict, this option will force the merge process to automatically favor changes from the dest branch ('dest-wins') or from the source branch('source-wins'). In case no selection is made, the merge process will fail in case of a conflict",
        })
        .exactOptional(),
      force: z
        .boolean()
        .default(false)
        .meta({
          description: 'Allow merge into a read-only branch or into a branch with the same content',
        })
        .exactOptional(),
      allow_empty: z
        .boolean()
        .default(false)
        .meta({ description: 'Allow merge when the branches have the same content' })
        .exactOptional(),
      squash_merge: z
        .boolean()
        .default(false)
        .meta({
          description:
            "If set, set only the destination branch as a parent, which \"squashes\" the merge to\nappear as a single commit on the destination branch.  The source commit is no longer\na part of the merge commit; consider adding it to the 'metadata' or 'message'\nfields.  This behaves like a GitHub or GitLab \"squash merge\", or in Git terms 'git\nmerge --squash; git commit ...'.\n",
        })
        .exactOptional(),
    }),
  )
  .output(MergeResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositoryBranchesBranchDiff = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/branches/{branch}/diff',
    tags: ['branches'],
    summary: 'diff branch',
    successDescription: 'diff of branch uncommitted changes',
  })
  .input(
    z.object({
      repository: z.string(),
      branch: z.string(),
      after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      amount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(-1).max(1000),
        )
        .default(100)
        .exactOptional(),
      prefix: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      delimiter: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(DiffListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositoryRefsLeftRefDiffRightRef = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/refs/{leftRef}/diff/{rightRef}',
    tags: ['refs'],
    summary: 'diff references',
    successDescription: 'diff between refs',
  })
  .input(
    z.object({
      repository: z.string(),
      leftRef: z.string(),
      rightRef: z.string(),
      after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      amount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(-1).max(1000),
        )
        .default(100)
        .exactOptional(),
      prefix: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      delimiter: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      type: z.enum(['two_dot', 'three_dot']).default('three_dot').exactOptional(),
      include_right_stats: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(DiffListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositoryCommitsCommitId = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/commits/{commitId}',
    tags: ['commits'],
    summary: 'get commit',
    successDescription: 'commit',
  })
  .input(z.object({ repository: z.string(), commitId: z.string() }))
  .output(CommitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositoryRefsRefObjects = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/refs/{ref}/objects',
    tags: ['objects'],
    summary: 'get object content',
    successDescription: 'object content',
  })
  .input(
    z.object({
      repository: z.string(),
      ref: z.string(),
      path: z.string(),
      presign: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRepositoriesRepositoryBranchesBranchStagingPmpu = os
  .route({
    method: 'POST',
    path: '/repositories/{repository}/branches/{branch}/staging/pmpu',
    tags: ['experimental'],
    summary: 'Initiate a multipart upload',
    description:
      'Initiates a multipart upload and returns an upload ID with presigned URLs for each part (optional).\nPart numbers starts with 1. Each part except the last one has minimum size depends on the underlying blockstore implementation.\nFor example working with S3 blockstore, minimum size is 5MB (excluding the last part).\n',
    successStatus: 201,
    successDescription: 'Presign multipart upload initiated',
  })
  .input(
    z.object({
      repository: z.string(),
      branch: z.string(),
      path: z.string(),
      parts: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PresignMultipartUploadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRepositoriesRepositoryBranchesBranchStagingPmpuUploadId = os
  .route({
    method: 'PUT',
    path: '/repositories/{repository}/branches/{branch}/staging/pmpu/{uploadId}',
    tags: ['experimental'],
    summary: 'Complete a presign multipart upload request',
    description: 'Completes a presign multipart upload by assembling the uploaded parts.',
    successDescription: 'Presign multipart upload completed',
  })
  .input(
    z.object({
      repository: z.string(),
      branch: z.string(),
      uploadId: z.string(),
      path: z.string(),
      physical_address: z.string(),
      parts: z
        .array(UploadPartSchema)
        .meta({
          description: 'List of uploaded parts, should be ordered by ascending part number',
        }),
      user_metadata: z.record(z.string(), z.string()).exactOptional(),
      content_type: z.string().meta({ description: 'Object media type' }).exactOptional(),
    }),
  )
  .output(ObjectStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRepositoriesRepositoryBranchesBranchStagingPmpuUploadId = os
  .route({
    method: 'DELETE',
    path: '/repositories/{repository}/branches/{branch}/staging/pmpu/{uploadId}',
    tags: ['experimental'],
    summary: 'Abort a presign multipart upload',
    description: 'Aborts a presign multipart upload.',
    successStatus: 204,
    successDescription: 'Presign multipart upload aborted',
  })
  .input(
    z.object({
      repository: z.string(),
      branch: z.string(),
      uploadId: z.string(),
      path: z.string(),
      physical_address: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumber = os
  .route({
    method: 'PUT',
    path: '/repositories/{repository}/branches/{branch}/staging/pmpu/{uploadId}/parts/{partNumber}',
    tags: ['experimental'],
    description: 'Return a presigned URL to upload into a presigned multipart upload.',
    successDescription: 'presigned URL to use for upload',
  })
  .input(
    z.object({
      repository: z.string(),
      branch: z.string(),
      uploadId: z.string(),
      partNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10000),
      ),
      path: z.string(),
      physical_address: z
        .string()
        .meta({
          description:
            'The physical address (of the entire intended object) returned from\ncreatePresignMultipartUpload.\n',
        }),
    }),
  )
  .output(UploadToSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberCopy = os
  .route({
    method: 'PUT',
    path: '/repositories/{repository}/branches/{branch}/staging/pmpu/{uploadId}/parts/{partNumber}/copy',
    tags: ['experimental'],
    description: 'Upload a part by copying part of another object.',
    successStatus: 204,
    successDescription: 'part copied',
  })
  .input(
    z.object({
      repository: z.string(),
      branch: z.string(),
      uploadId: z.string(),
      partNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(10000),
      ),
      path: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositoryBranchesBranchStagingBacking = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/branches/{branch}/staging/backing',
    tags: ['staging'],
    summary: 'generate an address to which the client can upload an object',
    successDescription: 'physical address for staging area',
  })
  .input(
    z.object({
      repository: z.string(),
      branch: z.string(),
      path: z.string(),
      presign: z.stringbool().exactOptional(),
    }),
  )
  .output(StagingLocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRepositoriesRepositoryBranchesBranchStagingBacking = os
  .route({
    method: 'PUT',
    path: '/repositories/{repository}/branches/{branch}/staging/backing',
    tags: ['staging'],
    summary: 'associate staging on this physical address with a path',
    description:
      "Link the physical address with the path in lakeFS, creating an uncommitted change.\nThe given address can be one generated by getPhysicalAddress, or an address outside the repository's storage namespace.\n",
    successDescription: 'object metadata',
  })
  .input(
    z.object({
      repository: z.string(),
      branch: z.string(),
      path: z.string(),
      staging: StagingLocationSchema,
      checksum: z
        .string()
        .meta({
          description: 'unique identifier of object content on backing store (typically ETag)',
        }),
      size_bytes: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      user_metadata: z.record(z.string(), z.string()).exactOptional(),
      content_type: z.string().meta({ description: 'Object media type' }).exactOptional(),
      mtime: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Unix Epoch in seconds.  May be ignored by server.' })
        .exactOptional(),
      force: z.boolean().default(false).exactOptional(),
    }),
  )
  .output(ObjectStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositoryBranchesBranchImport = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/branches/{branch}/import',
    tags: ['import'],
    summary: 'get import status',
    successDescription: 'import status',
  })
  .input(z.object({ repository: z.string(), branch: z.string(), id: z.string() }))
  .output(ImportStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRepositoriesRepositoryBranchesBranchImport = os
  .route({
    method: 'POST',
    path: '/repositories/{repository}/branches/{branch}/import',
    tags: ['import'],
    summary: 'import data from object store',
    successStatus: 202,
    successDescription: 'Import started',
  })
  .input(
    z.object({
      repository: z.string(),
      branch: z.string(),
      paths: z.array(ImportLocationSchema),
      commit: CommitCreationSchema,
      force: z.boolean().default(false).exactOptional(),
    }),
  )
  .output(ImportCreationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRepositoriesRepositoryBranchesBranchImport = os
  .route({
    method: 'DELETE',
    path: '/repositories/{repository}/branches/{branch}/import',
    tags: ['import'],
    summary: 'cancel ongoing import',
    successStatus: 204,
    successDescription: 'import canceled successfully',
  })
  .input(z.object({ repository: z.string(), branch: z.string(), id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositoryBranchesBranchObjectsStageAllowed = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/branches/{branch}/objects/stage_allowed',
    tags: ['internal'],
    successStatus: 204,
    successDescription:
      'User has permissions to upload this object. This does not guarantee that the upload will be successful or even possible. It indicates only the permission at the time of calling this endpoint',
  })
  .input(z.object({ repository: z.string(), branch: z.string(), path: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRepositoriesRepositoryBranchesBranchObjects = os
  .route({
    method: 'POST',
    path: '/repositories/{repository}/branches/{branch}/objects',
    tags: ['objects'],
    successStatus: 201,
    successDescription: 'object metadata',
  })
  .input(
    z.object({
      repository: z.string(),
      branch: z.string(),
      path: z.string(),
      storageClass: z.string().exactOptional(),
      force: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(ObjectStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRepositoriesRepositoryBranchesBranchObjects = os
  .route({
    method: 'PUT',
    path: '/repositories/{repository}/branches/{branch}/objects',
    tags: ['internal'],
    summary: "stage an object's metadata for the given branch",
    deprecated: true,
    successStatus: 201,
    successDescription: 'object metadata',
  })
  .input(
    z.object({
      repository: z.string(),
      branch: z.string(),
      path: z.string(),
      physical_address: z.string(),
      checksum: z.string(),
      size_bytes: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64()),
      mtime: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Unix Epoch in seconds' })
        .exactOptional(),
      metadata: ObjectUserMetadataSchema.exactOptional(),
      content_type: z.string().meta({ description: 'Object media type' }).exactOptional(),
      force: z.boolean().default(false).exactOptional(),
    }),
  )
  .output(ObjectStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRepositoriesRepositoryBranchesBranchObjects = os
  .route({
    method: 'DELETE',
    path: '/repositories/{repository}/branches/{branch}/objects',
    tags: ['objects'],
    summary: 'delete object. Missing objects will not return a NotFound error.',
    successStatus: 204,
    successDescription: 'object deleted successfully',
  })
  .input(
    z.object({
      repository: z.string(),
      branch: z.string(),
      path: z.string(),
      force: z.stringbool().default(false).exactOptional(),
      no_tombstone: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRepositoriesRepositoryBranchesBranchObjectsDelete = os
  .route({
    method: 'POST',
    path: '/repositories/{repository}/branches/{branch}/objects/delete',
    tags: ['objects'],
    summary: 'delete objects. Missing objects will not return a NotFound error.',
    successDescription: 'Delete objects response',
  })
  .input(
    z.object({
      repository: z.string(),
      branch: z.string(),
      force: z.stringbool().default(false).exactOptional(),
      no_tombstone: z.stringbool().default(false).exactOptional(),
      paths: z.array(z.string().meta({ description: 'Object path' })),
    }),
  )
  .output(ObjectErrorListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRepositoriesRepositoryBranchesBranchObjectsCopy = os
  .route({
    method: 'POST',
    path: '/repositories/{repository}/branches/{branch}/objects/copy',
    tags: ['objects'],
    summary: 'create a copy of an object',
    successStatus: 201,
    successDescription: 'Copy object response',
  })
  .input(
    z.object({
      repository: z.string(),
      branch: z.string(),
      dest_path: z.string(),
      src_path: z.string().meta({ description: 'path of the copied object relative to the ref' }),
      src_ref: z
        .string()
        .meta({ description: 'a reference, if empty uses the provided branch as ref' })
        .exactOptional(),
      force: z.boolean().default(false).exactOptional(),
      shallow: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Create a shallow copy of the object (without copying the actual data). At the moment shallow copy only works for same repository and branch. \nPlease note that shallow copied objects might be in contention with garbage collection and branch retention policies - use with caution.\n',
        })
        .exactOptional(),
    }),
  )
  .output(ObjectStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositoryRefsRefObjectsStat = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/refs/{ref}/objects/stat',
    tags: ['objects'],
    summary: 'get object metadata',
    successDescription: 'object metadata',
  })
  .input(
    z.object({
      repository: z.string(),
      ref: z.string(),
      path: z.string(),
      user_metadata: z.stringbool().default(true).exactOptional(),
      presign: z.stringbool().exactOptional(),
    }),
  )
  .output(ObjectStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRepositoriesRepositoryBranchesBranchObjectsStatUserMetadata = os
  .route({
    method: 'PUT',
    path: '/repositories/{repository}/branches/{branch}/objects/stat/user_metadata',
    tags: ['objects', 'experimental'],
    summary: 'rewrite (all) object metadata',
    successStatus: 201,
    successDescription: 'User metadata updated',
  })
  .input(
    z.object({
      repository: z.string(),
      branch: z.string(),
      path: z.string(),
      set: ObjectUserMetadataSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositoryRefsRefObjectsUnderlyingProperties = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/refs/{ref}/objects/underlyingProperties',
    tags: ['objects'],
    summary: 'get object properties on underlying storage',
    successDescription: 'object metadata on underlying storage',
  })
  .input(z.object({ repository: z.string(), ref: z.string(), path: z.string() }))
  .output(UnderlyingObjectPropertiesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositoryRefsRefObjectsLs = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/refs/{ref}/objects/ls',
    tags: ['objects'],
    summary: 'list objects under a given prefix',
    successDescription: 'object listing',
  })
  .input(
    z.object({
      repository: z.string(),
      ref: z.string(),
      user_metadata: z.stringbool().default(true).exactOptional(),
      presign: z.stringbool().exactOptional(),
      after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      amount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(-1).max(1000),
        )
        .default(100)
        .exactOptional(),
      delimiter: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      prefix: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(ObjectStatsListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRepositoriesRepositoryRefsBranchSymlink = os
  .route({
    method: 'POST',
    path: '/repositories/{repository}/refs/{branch}/symlink',
    tags: ['internal'],
    summary: 'creates symlink files corresponding to the given directory',
    successStatus: 201,
    successDescription: 'location created',
  })
  .input(
    z.object({ repository: z.string(), branch: z.string(), location: z.string().exactOptional() }),
  )
  .output(StorageURISchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositoryActionsRuns = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/actions/runs',
    tags: ['actions'],
    summary: 'list runs',
    successDescription: 'list action runs',
  })
  .input(
    z.object({
      repository: z.string(),
      after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      amount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(-1).max(1000),
        )
        .default(100)
        .exactOptional(),
      branch: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      commit: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .output(ActionRunListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositoryActionsRunsRunId = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/actions/runs/{run_id}',
    tags: ['actions'],
    summary: 'get a run',
    successDescription: 'action run result',
  })
  .input(z.object({ repository: z.string(), run_id: z.string() }))
  .output(ActionRunSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositoryActionsRunsRunIdHooks = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/actions/runs/{run_id}/hooks',
    tags: ['actions'],
    summary: 'list run hooks',
    successDescription: 'list specific run hooks',
  })
  .input(
    z.object({
      repository: z.string(),
      run_id: z.string(),
      after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      amount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(-1).max(1000),
        )
        .default(100)
        .exactOptional(),
    }),
  )
  .output(HookRunListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutput = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/actions/runs/{run_id}/hooks/{hook_run_id}/output',
    tags: ['actions'],
    summary: 'get run hook output',
    successDescription: 'run hook output',
  })
  .input(z.object({ repository: z.string(), run_id: z.string(), hook_run_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositoryMetadataObjectTypeObjectId = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/metadata/object/{type}/{object_id}',
    tags: ['internal'],
    summary: 'return a lakeFS metadata object by ID',
    successDescription: 'object content',
  })
  .input(
    z.object({
      repository: z.string(),
      object_id: z.string(),
      type: z.enum(['range', 'meta_range']),
      presign: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositoryMetadataMetaRangeMetaRange = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/metadata/meta_range/{meta_range}',
    tags: ['metadata'],
    summary: 'return URI to a meta-range file',
    successDescription: 'meta-range URI',
  })
  .input(z.object({ repository: z.string(), meta_range: z.string() }))
  .output(StorageURISchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositoryMetadataRangeRange = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/metadata/range/{range}',
    tags: ['metadata'],
    summary: 'return URI to a range file',
    successDescription: 'range URI',
  })
  .input(z.object({ repository: z.string(), range: z.string() }))
  .output(StorageURISchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositoryGcRulesSetAllowed = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/gc/rules/set_allowed',
    tags: ['internal'],
    successStatus: 204,
    successDescription: 'User has permissions to set garbage collection rules on this repository',
  })
  .input(z.object({ repository: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositoryGcRules = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/gc/rules',
    tags: ['internal'],
    description: 'Deprecated; use getGCRules.',
    deprecated: true,
    successDescription: 'gc rule list',
  })
  .input(z.object({ repository: z.string() }))
  .output(GarbageCollectionRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRepositoriesRepositoryGcRules = os
  .route({
    method: 'POST',
    path: '/repositories/{repository}/gc/rules',
    tags: ['internal'],
    description: 'Deprecated; use setGCRules.',
    deprecated: true,
    successStatus: 204,
    successDescription: 'set garbage collection rules successfully',
  })
  .input(
    z.object({
      repository: z.string(),
      default_retention_days: z.int(),
      branches: z.array(GarbageCollectionRuleSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRepositoriesRepositoryGcRules = os
  .route({
    method: 'DELETE',
    path: '/repositories/{repository}/gc/rules',
    tags: ['internal'],
    description: 'Deprecated; use deleteGCRules.',
    deprecated: true,
    successStatus: 204,
    successDescription: 'deleted garbage collection rules successfully',
  })
  .input(z.object({ repository: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRepositoriesRepositoryGcPrepareCommits = os
  .route({
    method: 'POST',
    path: '/repositories/{repository}/gc/prepare_commits',
    tags: ['internal'],
    summary: 'save lists of active commits for garbage collection',
    successStatus: 201,
    successDescription: 'paths to commit dataset',
  })
  .input(z.object({ repository: z.string() }))
  .output(GarbageCollectionPrepareResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRepositoriesRepositoryGcPrepareCommitsAsync = os
  .route({
    method: 'POST',
    path: '/repositories/{repository}/gc/prepare_commits/async',
    tags: ['internal'],
    summary: 'prepare gc commits',
    successStatus: 202,
    successDescription: 'GC prepare task started',
  })
  .input(z.object({ repository: z.string() }))
  .output(TaskCreationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositoryGcPrepareCommitsStatus = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/gc/prepare_commits/status',
    tags: ['internal'],
    summary: 'get status of prepare gc commits operation',
    successDescription: 'prepare GC commits task status',
  })
  .input(z.object({ repository: z.string(), id: z.string() }))
  .output(PrepareGarbageCollectionCommitsStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRepositoriesRepositoryGcPrepareUncommited = os
  .route({
    method: 'POST',
    path: '/repositories/{repository}/gc/prepare_uncommited',
    tags: ['internal'],
    summary: 'save repository uncommitted metadata for garbage collection',
    successStatus: 201,
    successDescription: 'paths to commit dataset',
  })
  .input(z.object({ repository: z.string(), continuation_token: z.string().exactOptional() }))
  .output(PrepareGCUncommittedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositoryBranchProtectionSetAllowed = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/branch_protection/set_allowed',
    tags: ['internal'],
    successStatus: 204,
    successDescription:
      'User has permissions to create a branch protection rule in this repository',
  })
  .input(z.object({ repository: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositoryBranchProtection = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/branch_protection',
    tags: ['internal'],
    summary: 'get branch protection rules',
    deprecated: true,
    successDescription: 'branch protection rules',
  })
  .input(z.object({ repository: z.string() }))
  .output(z.array(BranchProtectionRuleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRepositoriesRepositoryBranchProtection = os
  .route({
    method: 'POST',
    path: '/repositories/{repository}/branch_protection',
    tags: ['internal'],
    deprecated: true,
    successStatus: 204,
    successDescription: 'branch protection rule created successfully',
  })
  .input(
    z.object({
      repository: z.string(),
      pattern: z
        .string()
        .min(1)
        .meta({
          description: 'fnmatch pattern for the branch name, supporting * and ? wildcards',
          examples: ['stable_*'],
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRepositoriesRepositoryBranchProtection = os
  .route({
    method: 'DELETE',
    path: '/repositories/{repository}/branch_protection',
    tags: ['internal'],
    deprecated: true,
    successStatus: 204,
    successDescription: 'branch protection rule deleted successfully',
  })
  .input(z.object({ repository: z.string(), pattern: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositoryPulls = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/pulls',
    tags: ['pulls', 'experimental'],
    summary: 'list pull requests',
    description:
      'Listed pull requests carry no description. Get a single pull request to read it.\n',
    successDescription: 'list of pull requests',
  })
  .input(
    z.object({
      repository: z.string(),
      prefix: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      after: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      amount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(-1).max(1000),
        )
        .default(100)
        .exactOptional(),
      status: z
        .enum(['open', 'closed', 'all'])
        .default('all')
        .meta({ description: 'filter pull requests by status' })
        .exactOptional(),
    }),
  )
  .output(PullRequestsListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRepositoriesRepositoryPulls = os
  .route({
    method: 'POST',
    path: '/repositories/{repository}/pulls',
    tags: ['pulls', 'experimental'],
    summary: 'create pull request',
    successStatus: 201,
    successDescription: 'pull request created',
  })
  .input(
    z.object({
      repository: z.string(),
      title: z.string(),
      description: z.string().exactOptional(),
      source_branch: z.string(),
      destination_branch: z.string(),
    }),
  )
  .output(PullRequestCreationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRepositoriesRepositoryPullsPullRequest = os
  .route({
    method: 'GET',
    path: '/repositories/{repository}/pulls/{pull_request}',
    tags: ['pulls', 'experimental'],
    summary: 'get pull request',
    successDescription: 'pull request',
  })
  .input(z.object({ repository: z.string(), pull_request: z.string() }))
  .output(PullRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRepositoriesRepositoryPullsPullRequest = os
  .route({
    method: 'PATCH',
    path: '/repositories/{repository}/pulls/{pull_request}',
    tags: ['pulls', 'experimental'],
    summary: 'update pull request',
    successDescription: 'pull request updated successfully',
  })
  .input(
    z.object({
      repository: z.string(),
      pull_request: z.string(),
      status: z.enum(['open', 'closed', 'merged']).exactOptional(),
      title: z.string().exactOptional(),
      description: z
        .string()
        .meta({ description: 'Absent when listing pull requests.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putRepositoriesRepositoryPullsPullRequestMerge = os
  .route({
    method: 'PUT',
    path: '/repositories/{repository}/pulls/{pull_request}/merge',
    tags: ['pulls', 'experimental'],
    summary: 'merge pull request',
    successDescription: 'merge completed',
  })
  .input(z.object({ repository: z.string(), pull_request: z.string() }))
  .output(MergeResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { initTRPC, TRPCError } from '@trpc/server'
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
  UploadPartCopyFromSchema,
  UploadPartSchema,
  UploadToSchema,
} from '../components'

const t = initTRPC.create()

export const repositoriesRouter = t.router({
  getRepositories: t.procedure
    .input(
      z.object({
        prefix: z.string().exactOptional(),
        after: z.string().exactOptional(),
        amount: z.int().min(-1).max(1000).default(100).exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(RepositoryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositories: t.procedure
    .input(
      z.object({
        bare: z.boolean().default(false).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepository: t.procedure
    .input(z.object({ repository: z.string() }))
    .output(RepositorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepository: t.procedure
    .input(z.object({ repository: z.string(), force: z.boolean().default(false).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryMetadata: t.procedure
    .input(z.object({ repository: z.string() }))
    .output(RepositoryMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryMetadata: t.procedure
    .input(z.object({ repository: z.string(), metadata: z.record(z.string(), z.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositoryMetadata: t.procedure
    .input(
      z.object({
        repository: z.string(),
        keys: z.array(z.string().meta({ description: 'metadata key' })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositorySettingsGcRules: t.procedure
    .input(z.object({ repository: z.string() }))
    .output(GarbageCollectionRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositorySettingsGcRules: t.procedure
    .input(
      z.object({
        repository: z.string(),
        default_retention_days: z.int(),
        branches: z.array(GarbageCollectionRuleSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositorySettingsGcRules: t.procedure
    .input(z.object({ repository: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositorySettingsBranchProtection: t.procedure
    .input(z.object({ repository: z.string() }))
    .output(z.array(BranchProtectionRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositorySettingsBranchProtection: t.procedure
    .input(z.object({ repository: z.string(), body: z.array(BranchProtectionRuleSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryRefsDump: t.procedure
    .input(z.object({ repository: z.string() }))
    .output(RefsDumpSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryRefsRestore: t.procedure
    .input(
      z.object({
        repository: z.string(),
        commits_meta_range_id: z.string(),
        tags_meta_range_id: z.string(),
        branches_meta_range_id: z.string(),
        force: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryDump: t.procedure
    .input(z.object({ repository: z.string(), task_id: z.string() }))
    .output(RepositoryDumpStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryDump: t.procedure
    .input(z.object({ repository: z.string() }))
    .output(TaskInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryRestore: t.procedure
    .input(z.object({ repository: z.string(), task_id: z.string() }))
    .output(RepositoryRestoreStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryRestore: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryTags: t.procedure
    .input(
      z.object({
        repository: z.string(),
        prefix: z.string().exactOptional(),
        after: z.string().exactOptional(),
        amount: z.int().min(-1).max(1000).default(100).exactOptional(),
      }),
    )
    .output(RefListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryTags: t.procedure
    .input(
      z.object({
        repository: z.string(),
        id: z.string().meta({ description: 'ID of tag to create' }),
        ref: z.string().meta({ description: 'the commit to tag' }),
        force: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(RefSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryTagsTag: t.procedure
    .input(z.object({ repository: z.string(), tag: z.string() }))
    .output(RefSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositoryTagsTag: t.procedure
    .input(
      z.object({ repository: z.string(), tag: z.string(), force: z.boolean().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryBranches: t.procedure
    .input(
      z.object({
        repository: z.string(),
        prefix: z.string().exactOptional(),
        after: z.string().exactOptional(),
        amount: z.int().min(-1).max(1000).default(100).exactOptional(),
        show_hidden: z
          .boolean()
          .default(false)
          .meta({
            description: 'When set - list all branches including hidden branches. *EXPERIMENTAL*',
          })
          .exactOptional(),
      }),
    )
    .output(RefListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranches: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryRefsRefCommits: t.procedure
    .input(
      z.object({
        repository: z.string(),
        ref: z.string(),
        after: z.string().exactOptional(),
        amount: z.int().min(-1).max(1000).default(100).exactOptional(),
        objects: z.array(z.string()).exactOptional(),
        prefixes: z.array(z.string()).exactOptional(),
        limit: z.boolean().exactOptional(),
        first_parent: z.boolean().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        stop_at: z.string().exactOptional(),
      }),
    )
    .output(CommitListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchesBranchCommits: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryCommits: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryBranchesBranch: t.procedure
    .input(z.object({ repository: z.string(), branch: z.string() }))
    .output(RefSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryBranchesBranch: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositoryBranchesBranch: t.procedure
    .input(
      z.object({
        repository: z.string(),
        branch: z.string(),
        force: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryBranchesBranchHardReset: t.procedure
    .input(
      z.object({
        repository: z.string(),
        branch: z.string(),
        ref: z.string(),
        force: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchesBranchRevert: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchesBranchCherryPick: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryRefsSourceRefMergeDestinationBranch: t.procedure
    .input(
      z.object({ repository: z.string(), sourceRef: z.string(), destinationBranch: z.string() }),
    )
    .output(FindMergeBaseResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryRefsSourceRefMergeDestinationBranch: t.procedure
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
            description:
              'Allow merge into a read-only branch or into a branch with the same content',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryBranchesBranchDiff: t.procedure
    .input(
      z.object({
        after: z.string().exactOptional(),
        amount: z.int().min(-1).max(1000).default(100).exactOptional(),
        prefix: z.string().exactOptional(),
        delimiter: z.string().exactOptional(),
        repository: z.string(),
        branch: z.string(),
      }),
    )
    .output(DiffListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryRefsLeftRefDiffRightRef: t.procedure
    .input(
      z.object({
        repository: z.string(),
        leftRef: z.string(),
        rightRef: z.string(),
        after: z.string().exactOptional(),
        amount: z.int().min(-1).max(1000).default(100).exactOptional(),
        prefix: z.string().exactOptional(),
        delimiter: z.string().exactOptional(),
        type: z.enum(['two_dot', 'three_dot']).default('three_dot').exactOptional(),
        include_right_stats: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(DiffListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryCommitsCommitId: t.procedure
    .input(z.object({ repository: z.string(), commitId: z.string() }))
    .output(CommitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryRefsRefObjects: t.procedure
    .input(
      z.object({
        repository: z.string(),
        ref: z.string(),
        path: z.string(),
        presign: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headRepositoriesRepositoryRefsRefObjects: t.procedure
    .input(z.object({ repository: z.string(), ref: z.string(), path: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchesBranchStagingPmpu: t.procedure
    .input(
      z.object({
        repository: z.string(),
        branch: z.string(),
        path: z.string(),
        parts: z.int().exactOptional(),
      }),
    )
    .output(PresignMultipartUploadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryBranchesBranchStagingPmpuUploadId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositoryBranchesBranchStagingPmpuUploadId: t.procedure
    .input(
      z.object({
        repository: z.string(),
        branch: z.string(),
        uploadId: z.string(),
        path: z.string(),
        physical_address: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumber: t.procedure
    .input(
      z.object({
        repository: z.string(),
        branch: z.string(),
        uploadId: z.string(),
        path: z.string(),
        partNumber: z.int().min(1).max(10000),
        physical_address: z
          .string()
          .meta({
            description:
              'The physical address (of the entire intended object) returned from\ncreatePresignMultipartUpload.\n',
          }),
      }),
    )
    .output(UploadToSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberCopy: t.procedure
    .input(
      z.object({
        repository: z.string(),
        branch: z.string(),
        uploadId: z.string(),
        path: z.string(),
        partNumber: z.int().min(1).max(10000),
        body: UploadPartCopyFromSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryBranchesBranchStagingBacking: t.procedure
    .input(
      z.object({
        repository: z.string(),
        branch: z.string(),
        path: z.string(),
        presign: z.boolean().exactOptional(),
      }),
    )
    .output(StagingLocationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryBranchesBranchStagingBacking: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryBranchesBranchImport: t.procedure
    .input(z.object({ repository: z.string(), branch: z.string(), id: z.string() }))
    .output(ImportStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchesBranchImport: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositoryBranchesBranchImport: t.procedure
    .input(z.object({ repository: z.string(), branch: z.string(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryBranchesBranchObjectsStageAllowed: t.procedure
    .input(z.object({ repository: z.string(), branch: z.string(), path: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryBranchesBranchObjects: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchesBranchObjects: t.procedure
    .input(
      z.object({
        repository: z.string(),
        branch: z.string(),
        path: z.string(),
        storageClass: z.string().exactOptional(),
        force: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(ObjectStatsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositoryBranchesBranchObjects: t.procedure
    .input(
      z.object({
        repository: z.string(),
        branch: z.string(),
        path: z.string(),
        force: z.boolean().default(false).exactOptional(),
        no_tombstone: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchesBranchObjectsDelete: t.procedure
    .input(
      z.object({
        repository: z.string(),
        branch: z.string(),
        force: z.boolean().default(false).exactOptional(),
        no_tombstone: z.boolean().default(false).exactOptional(),
        paths: z.array(z.string().meta({ description: 'Object path' })),
      }),
    )
    .output(ObjectErrorListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchesBranchObjectsCopy: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryRefsRefObjectsStat: t.procedure
    .input(
      z.object({
        repository: z.string(),
        ref: z.string(),
        path: z.string(),
        user_metadata: z.boolean().default(true).exactOptional(),
        presign: z.boolean().exactOptional(),
      }),
    )
    .output(ObjectStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryBranchesBranchObjectsStatUserMetadata: t.procedure
    .input(
      z.object({
        repository: z.string(),
        branch: z.string(),
        path: z.string(),
        set: ObjectUserMetadataSchema.meta({ description: 'Set this object user metadata' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryRefsRefObjectsUnderlyingProperties: t.procedure
    .input(z.object({ repository: z.string(), ref: z.string(), path: z.string() }))
    .output(UnderlyingObjectPropertiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryRefsRefObjectsLs: t.procedure
    .input(
      z.object({
        repository: z.string(),
        ref: z.string(),
        user_metadata: z.boolean().default(true).exactOptional(),
        presign: z.boolean().exactOptional(),
        after: z.string().exactOptional(),
        amount: z.int().min(-1).max(1000).default(100).exactOptional(),
        delimiter: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
      }),
    )
    .output(ObjectStatsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryRefsBranchSymlink: t.procedure
    .input(
      z.object({
        repository: z.string(),
        branch: z.string(),
        location: z.string().exactOptional(),
      }),
    )
    .output(StorageURISchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryActionsRuns: t.procedure
    .input(
      z.object({
        repository: z.string(),
        after: z.string().exactOptional(),
        amount: z.int().min(-1).max(1000).default(100).exactOptional(),
        branch: z.string().exactOptional(),
        commit: z.string().exactOptional(),
      }),
    )
    .output(ActionRunListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryActionsRunsRunId: t.procedure
    .input(z.object({ repository: z.string(), run_id: z.string() }))
    .output(ActionRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryActionsRunsRunIdHooks: t.procedure
    .input(
      z.object({
        repository: z.string(),
        run_id: z.string(),
        after: z.string().exactOptional(),
        amount: z.int().min(-1).max(1000).default(100).exactOptional(),
      }),
    )
    .output(HookRunListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutput: t.procedure
    .input(z.object({ repository: z.string(), run_id: z.string(), hook_run_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryMetadataObjectTypeObjectId: t.procedure
    .input(
      z.object({
        repository: z.string(),
        object_id: z.string(),
        type: z.enum(['range', 'meta_range']),
        presign: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryMetadataMetaRangeMetaRange: t.procedure
    .input(z.object({ repository: z.string(), meta_range: z.string() }))
    .output(StorageURISchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryMetadataRangeRange: t.procedure
    .input(z.object({ repository: z.string(), range: z.string() }))
    .output(StorageURISchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryGcRulesSetAllowed: t.procedure
    .input(z.object({ repository: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryGcRules: t.procedure
    .input(z.object({ repository: z.string() }))
    .output(GarbageCollectionRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryGcRules: t.procedure
    .input(
      z.object({
        repository: z.string(),
        default_retention_days: z.int(),
        branches: z.array(GarbageCollectionRuleSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositoryGcRules: t.procedure
    .input(z.object({ repository: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryGcPrepareCommits: t.procedure
    .input(z.object({ repository: z.string() }))
    .output(GarbageCollectionPrepareResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryGcPrepareCommitsAsync: t.procedure
    .input(z.object({ repository: z.string() }))
    .output(TaskCreationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryGcPrepareCommitsStatus: t.procedure
    .input(z.object({ repository: z.string(), id: z.string() }))
    .output(PrepareGarbageCollectionCommitsStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryGcPrepareUncommited: t.procedure
    .input(z.object({ repository: z.string(), continuation_token: z.string().exactOptional() }))
    .output(PrepareGCUncommittedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryBranchProtectionSetAllowed: t.procedure
    .input(z.object({ repository: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryBranchProtection: t.procedure
    .input(z.object({ repository: z.string() }))
    .output(z.array(BranchProtectionRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchProtection: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositoryBranchProtection: t.procedure
    .input(z.object({ repository: z.string(), pattern: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryPulls: t.procedure
    .input(
      z.object({
        repository: z.string(),
        prefix: z.string().exactOptional(),
        after: z.string().exactOptional(),
        amount: z.int().min(-1).max(1000).default(100).exactOptional(),
        status: z
          .enum(['open', 'closed', 'all'])
          .default('all')
          .meta({ description: 'filter pull requests by status' })
          .exactOptional(),
      }),
    )
    .output(PullRequestsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryPulls: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryPullsPullRequest: t.procedure
    .input(z.object({ repository: z.string(), pull_request: z.string() }))
    .output(PullRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRepositoriesRepositoryPullsPullRequest: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryPullsPullRequestMerge: t.procedure
    .input(z.object({ repository: z.string(), pull_request: z.string() }))
    .output(MergeResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

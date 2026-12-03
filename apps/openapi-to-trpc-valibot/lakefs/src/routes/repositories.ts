import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        prefix: v.optional(v.string()),
        after: v.optional(v.string()),
        amount: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(1000)), 100),
        search: v.optional(v.string()),
      }),
    )
    .output(RepositoryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositories: t.procedure
    .input(
      v.object({
        bare: v.optional(v.boolean(), false),
        name: v.pipe(v.string(), v.regex(/^[a-z0-9][a-z0-9-]{2,62}$/)),
        storage_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Unique identifier of the underlying data store. *EXPERIMENTAL*'),
          ),
        ),
        storage_namespace: v.pipe(
          v.pipe(v.string(), v.regex(/^(s3|gs|https?|mem|local|transient):\/\/.*$/)),
          v.description(
            'Filesystem URI to store the underlying data in (e.g. "s3://my-bucket/some/path/")',
          ),
          v.metadata({ examples: ['s3://example-bucket/'] }),
        ),
        default_branch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['main'] }))),
        sample_data: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [true] })),
        read_only: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [true] })),
      }),
    )
    .output(RepositorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepository: t.procedure
    .input(v.object({ repository: v.string() }))
    .output(RepositorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepository: t.procedure
    .input(v.object({ repository: v.string(), force: v.optional(v.boolean(), false) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryMetadata: t.procedure
    .input(v.object({ repository: v.string() }))
    .output(RepositoryMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryMetadata: t.procedure
    .input(v.object({ repository: v.string(), metadata: v.record(v.string(), v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositoryMetadata: t.procedure
    .input(
      v.object({
        repository: v.string(),
        keys: v.array(v.pipe(v.string(), v.description('metadata key'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositorySettingsGcRules: t.procedure
    .input(v.object({ repository: v.string() }))
    .output(GarbageCollectionRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositorySettingsGcRules: t.procedure
    .input(
      v.object({
        repository: v.string(),
        default_retention_days: v.pipe(v.number(), v.integer()),
        branches: v.array(GarbageCollectionRuleSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositorySettingsGcRules: t.procedure
    .input(v.object({ repository: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositorySettingsBranchProtection: t.procedure
    .input(v.object({ repository: v.string() }))
    .output(v.array(BranchProtectionRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositorySettingsBranchProtection: t.procedure
    .input(v.object({ repository: v.string(), body: v.array(BranchProtectionRuleSchema) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryRefsDump: t.procedure
    .input(v.object({ repository: v.string() }))
    .output(RefsDumpSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryRefsRestore: t.procedure
    .input(
      v.object({
        repository: v.string(),
        commits_meta_range_id: v.string(),
        tags_meta_range_id: v.string(),
        branches_meta_range_id: v.string(),
        force: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryDump: t.procedure
    .input(v.object({ repository: v.string(), task_id: v.string() }))
    .output(RepositoryDumpStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryDump: t.procedure
    .input(v.object({ repository: v.string() }))
    .output(TaskInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryRestore: t.procedure
    .input(v.object({ repository: v.string(), task_id: v.string() }))
    .output(RepositoryRestoreStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryRestore: t.procedure
    .input(
      v.object({
        repository: v.string(),
        commits_meta_range_id: v.string(),
        tags_meta_range_id: v.string(),
        branches_meta_range_id: v.string(),
        force: v.optional(v.boolean(), false),
      }),
    )
    .output(TaskInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryTags: t.procedure
    .input(
      v.object({
        repository: v.string(),
        prefix: v.optional(v.string()),
        after: v.optional(v.string()),
        amount: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(1000)), 100),
      }),
    )
    .output(RefListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryTags: t.procedure
    .input(
      v.object({
        repository: v.string(),
        id: v.pipe(v.string(), v.description('ID of tag to create')),
        ref: v.pipe(v.string(), v.description('the commit to tag')),
        force: v.optional(v.boolean(), false),
      }),
    )
    .output(RefSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryTagsTag: t.procedure
    .input(v.object({ repository: v.string(), tag: v.string() }))
    .output(RefSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositoryTagsTag: t.procedure
    .input(v.object({ repository: v.string(), tag: v.string(), force: v.optional(v.boolean()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryBranches: t.procedure
    .input(
      v.object({
        repository: v.string(),
        prefix: v.optional(v.string()),
        after: v.optional(v.string()),
        amount: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(1000)), 100),
        show_hidden: v.pipe(
          v.optional(v.boolean(), false),
          v.description('When set - list all branches including hidden branches. *EXPERIMENTAL*'),
        ),
      }),
    )
    .output(RefListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranches: t.procedure
    .input(
      v.object({
        repository: v.string(),
        name: v.string(),
        source: v.string(),
        force: v.optional(v.boolean(), false),
        hidden: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When set, branch will not show up when listing branches by default. *EXPERIMENTAL*',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryRefsRefCommits: t.procedure
    .input(
      v.object({
        repository: v.string(),
        ref: v.string(),
        after: v.optional(v.string()),
        amount: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(1000)), 100),
        objects: v.optional(v.array(v.string())),
        prefixes: v.optional(v.array(v.string())),
        limit: v.optional(v.boolean()),
        first_parent: v.optional(v.boolean()),
        since: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        stop_at: v.optional(v.string()),
      }),
    )
    .output(CommitListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchesBranchCommits: t.procedure
    .input(
      v.object({
        repository: v.string(),
        branch: v.string(),
        source_metarange: v.optional(v.string()),
        message: v.string(),
        metadata: v.optional(v.record(v.string(), v.string())),
        date: v.optional(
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
              'set date to override creation date in the commit (Unix Epoch in seconds)',
            ),
          ),
        ),
        allow_empty: v.pipe(
          v.optional(v.boolean(), false),
          v.description('sets whether a commit can contain no changes'),
        ),
        force: v.optional(v.boolean(), false),
      }),
    )
    .output(CommitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryCommits: t.procedure
    .input(
      v.object({
        repository: v.string(),
        commit_id: v.pipe(v.string(), v.description('id of the commit record')),
        version: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1)),
          v.description('version of the commit record'),
        ),
        committer: v.pipe(v.string(), v.description('committer of the commit record')),
        message: v.pipe(v.string(), v.description('message of the commit record')),
        metarange_id: v.pipe(v.string(), v.description('metarange_id of the commit record')),
        creation_date: v.pipe(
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
          v.description('Unix Epoch in seconds'),
        ),
        parents: v.pipe(v.array(v.string()), v.description('parents of the commit record')),
        metadata: v.optional(
          v.pipe(v.record(v.string(), v.string()), v.description('metadata of the commit record')),
        ),
        generation: v.pipe(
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
          v.description('generation of the commit record'),
        ),
        force: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryBranchesBranch: t.procedure
    .input(v.object({ repository: v.string(), branch: v.string() }))
    .output(RefSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryBranchesBranch: t.procedure
    .input(
      v.object({
        repository: v.string(),
        branch: v.string(),
        type: v.pipe(
          v.picklist(['object', 'common_prefix', 'reset']),
          v.description('What to reset according to path.'),
        ),
        path: v.optional(v.string()),
        force: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositoryBranchesBranch: t.procedure
    .input(
      v.object({
        repository: v.string(),
        branch: v.string(),
        force: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryBranchesBranchHardReset: t.procedure
    .input(
      v.object({
        repository: v.string(),
        branch: v.string(),
        ref: v.string(),
        force: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchesBranchRevert: t.procedure
    .input(
      v.object({
        repository: v.string(),
        branch: v.string(),
        ref: v.pipe(v.string(), v.description('the commit to revert, given by a ref')),
        commit_overrides: v.optional(CommitOverridesSchema),
        parent_number: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'when reverting a merge commit, the parent number (starting from 1) relative to which to perform the revert.',
          ),
        ),
        force: v.optional(v.boolean(), false),
        allow_empty: v.pipe(
          v.optional(v.boolean(), false),
          v.description('allow empty commit (revert without changes)'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchesBranchCherryPick: t.procedure
    .input(
      v.object({
        repository: v.string(),
        branch: v.string(),
        ref: v.pipe(v.string(), v.description('the commit to cherry-pick, given by a ref')),
        parent_number: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'When cherry-picking a merge commit, the parent number (starting from 1) with which to perform the diff.\nThe default branch is parent 1.\n',
            ),
          ),
        ),
        commit_overrides: v.optional(CommitOverridesSchema),
        force: v.optional(v.boolean(), false),
      }),
    )
    .output(CommitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryRefsSourceRefMergeDestinationBranch: t.procedure
    .input(
      v.object({ repository: v.string(), sourceRef: v.string(), destinationBranch: v.string() }),
    )
    .output(FindMergeBaseResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryRefsSourceRefMergeDestinationBranch: t.procedure
    .input(
      v.object({
        repository: v.string(),
        sourceRef: v.string(),
        destinationBranch: v.string(),
        message: v.optional(v.string()),
        metadata: v.optional(v.record(v.string(), v.string())),
        strategy: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "In case of a merge conflict, this option will force the merge process to automatically favor changes from the dest branch ('dest-wins') or from the source branch('source-wins'). In case no selection is made, the merge process will fail in case of a conflict",
            ),
          ),
        ),
        force: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Allow merge into a read-only branch or into a branch with the same content',
          ),
        ),
        allow_empty: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Allow merge when the branches have the same content'),
        ),
        squash_merge: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "If set, set only the destination branch as a parent, which \"squashes\" the merge to\nappear as a single commit on the destination branch.  The source commit is no longer\na part of the merge commit; consider adding it to the 'metadata' or 'message'\nfields.  This behaves like a GitHub or GitLab \"squash merge\", or in Git terms 'git\nmerge --squash; git commit ...'.\n",
          ),
        ),
      }),
    )
    .output(MergeResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryBranchesBranchDiff: t.procedure
    .input(
      v.object({
        after: v.optional(v.string()),
        amount: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(1000)), 100),
        prefix: v.optional(v.string()),
        delimiter: v.optional(v.string()),
        repository: v.string(),
        branch: v.string(),
      }),
    )
    .output(DiffListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryRefsLeftRefDiffRightRef: t.procedure
    .input(
      v.object({
        repository: v.string(),
        leftRef: v.string(),
        rightRef: v.string(),
        after: v.optional(v.string()),
        amount: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(1000)), 100),
        prefix: v.optional(v.string()),
        delimiter: v.optional(v.string()),
        type: v.optional(v.picklist(['two_dot', 'three_dot']), 'three_dot'),
        include_right_stats: v.optional(v.boolean(), false),
      }),
    )
    .output(DiffListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryCommitsCommitId: t.procedure
    .input(v.object({ repository: v.string(), commitId: v.string() }))
    .output(CommitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryRefsRefObjects: t.procedure
    .input(
      v.object({
        repository: v.string(),
        ref: v.string(),
        path: v.string(),
        presign: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headRepositoriesRepositoryRefsRefObjects: t.procedure
    .input(v.object({ repository: v.string(), ref: v.string(), path: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchesBranchStagingPmpu: t.procedure
    .input(
      v.object({
        repository: v.string(),
        branch: v.string(),
        path: v.string(),
        parts: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(PresignMultipartUploadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryBranchesBranchStagingPmpuUploadId: t.procedure
    .input(
      v.object({
        repository: v.string(),
        branch: v.string(),
        uploadId: v.string(),
        path: v.string(),
        physical_address: v.string(),
        parts: v.pipe(
          v.array(UploadPartSchema),
          v.description('List of uploaded parts, should be ordered by ascending part number'),
        ),
        user_metadata: v.optional(v.record(v.string(), v.string())),
        content_type: v.optional(v.pipe(v.string(), v.description('Object media type'))),
      }),
    )
    .output(ObjectStatsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositoryBranchesBranchStagingPmpuUploadId: t.procedure
    .input(
      v.object({
        repository: v.string(),
        branch: v.string(),
        uploadId: v.string(),
        path: v.string(),
        physical_address: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumber: t.procedure
    .input(
      v.object({
        repository: v.string(),
        branch: v.string(),
        uploadId: v.string(),
        path: v.string(),
        partNumber: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
        physical_address: v.pipe(
          v.string(),
          v.description(
            'The physical address (of the entire intended object) returned from\ncreatePresignMultipartUpload.\n',
          ),
        ),
      }),
    )
    .output(UploadToSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberCopy: t.procedure
    .input(
      v.object({
        repository: v.string(),
        branch: v.string(),
        uploadId: v.string(),
        path: v.string(),
        partNumber: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
        body: UploadPartCopyFromSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryBranchesBranchStagingBacking: t.procedure
    .input(
      v.object({
        repository: v.string(),
        branch: v.string(),
        path: v.string(),
        presign: v.optional(v.boolean()),
      }),
    )
    .output(StagingLocationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryBranchesBranchStagingBacking: t.procedure
    .input(
      v.object({
        repository: v.string(),
        branch: v.string(),
        path: v.string(),
        staging: StagingLocationSchema,
        checksum: v.pipe(
          v.string(),
          v.description('unique identifier of object content on backing store (typically ETag)'),
        ),
        size_bytes: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        user_metadata: v.optional(v.record(v.string(), v.string())),
        content_type: v.optional(v.pipe(v.string(), v.description('Object media type'))),
        mtime: v.optional(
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
            v.description('Unix Epoch in seconds.  May be ignored by server.'),
          ),
        ),
        force: v.optional(v.boolean(), false),
      }),
    )
    .output(ObjectStatsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryBranchesBranchImport: t.procedure
    .input(v.object({ repository: v.string(), branch: v.string(), id: v.string() }))
    .output(ImportStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchesBranchImport: t.procedure
    .input(
      v.object({
        repository: v.string(),
        branch: v.string(),
        paths: v.array(ImportLocationSchema),
        commit: CommitCreationSchema,
        force: v.optional(v.boolean(), false),
      }),
    )
    .output(ImportCreationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositoryBranchesBranchImport: t.procedure
    .input(v.object({ repository: v.string(), branch: v.string(), id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryBranchesBranchObjectsStageAllowed: t.procedure
    .input(v.object({ repository: v.string(), branch: v.string(), path: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryBranchesBranchObjects: t.procedure
    .input(
      v.object({
        repository: v.string(),
        branch: v.string(),
        path: v.string(),
        physical_address: v.string(),
        checksum: v.string(),
        size_bytes: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        mtime: v.optional(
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
            v.description('Unix Epoch in seconds'),
          ),
        ),
        metadata: v.optional(ObjectUserMetadataSchema),
        content_type: v.optional(v.pipe(v.string(), v.description('Object media type'))),
        force: v.optional(v.boolean(), false),
      }),
    )
    .output(ObjectStatsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchesBranchObjects: t.procedure
    .input(
      v.object({
        repository: v.string(),
        branch: v.string(),
        path: v.string(),
        storageClass: v.optional(v.string()),
        force: v.optional(v.boolean(), false),
      }),
    )
    .output(ObjectStatsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositoryBranchesBranchObjects: t.procedure
    .input(
      v.object({
        repository: v.string(),
        branch: v.string(),
        path: v.string(),
        force: v.optional(v.boolean(), false),
        no_tombstone: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchesBranchObjectsDelete: t.procedure
    .input(
      v.object({
        repository: v.string(),
        branch: v.string(),
        force: v.optional(v.boolean(), false),
        no_tombstone: v.optional(v.boolean(), false),
        paths: v.array(v.pipe(v.string(), v.description('Object path'))),
      }),
    )
    .output(ObjectErrorListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchesBranchObjectsCopy: t.procedure
    .input(
      v.object({
        repository: v.string(),
        branch: v.string(),
        dest_path: v.string(),
        src_path: v.pipe(
          v.string(),
          v.description('path of the copied object relative to the ref'),
        ),
        src_ref: v.optional(
          v.pipe(
            v.string(),
            v.description('a reference, if empty uses the provided branch as ref'),
          ),
        ),
        force: v.optional(v.boolean(), false),
        shallow: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Create a shallow copy of the object (without copying the actual data). At the moment shallow copy only works for same repository and branch. \nPlease note that shallow copied objects might be in contention with garbage collection and branch retention policies - use with caution.\n',
          ),
        ),
      }),
    )
    .output(ObjectStatsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryRefsRefObjectsStat: t.procedure
    .input(
      v.object({
        repository: v.string(),
        ref: v.string(),
        path: v.string(),
        user_metadata: v.optional(v.boolean(), true),
        presign: v.optional(v.boolean()),
      }),
    )
    .output(ObjectStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryBranchesBranchObjectsStatUserMetadata: t.procedure
    .input(
      v.object({
        repository: v.string(),
        branch: v.string(),
        path: v.string(),
        set: v.pipe(ObjectUserMetadataSchema, v.description('Set this object user metadata')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryRefsRefObjectsUnderlyingProperties: t.procedure
    .input(v.object({ repository: v.string(), ref: v.string(), path: v.string() }))
    .output(UnderlyingObjectPropertiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryRefsRefObjectsLs: t.procedure
    .input(
      v.object({
        repository: v.string(),
        ref: v.string(),
        user_metadata: v.optional(v.boolean(), true),
        presign: v.optional(v.boolean()),
        after: v.optional(v.string()),
        amount: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(1000)), 100),
        delimiter: v.optional(v.string()),
        prefix: v.optional(v.string()),
      }),
    )
    .output(ObjectStatsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryRefsBranchSymlink: t.procedure
    .input(
      v.object({ repository: v.string(), branch: v.string(), location: v.optional(v.string()) }),
    )
    .output(StorageURISchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryActionsRuns: t.procedure
    .input(
      v.object({
        repository: v.string(),
        after: v.optional(v.string()),
        amount: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(1000)), 100),
        branch: v.optional(v.string()),
        commit: v.optional(v.string()),
      }),
    )
    .output(ActionRunListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryActionsRunsRunId: t.procedure
    .input(v.object({ repository: v.string(), run_id: v.string() }))
    .output(ActionRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryActionsRunsRunIdHooks: t.procedure
    .input(
      v.object({
        repository: v.string(),
        run_id: v.string(),
        after: v.optional(v.string()),
        amount: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(1000)), 100),
      }),
    )
    .output(HookRunListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutput: t.procedure
    .input(v.object({ repository: v.string(), run_id: v.string(), hook_run_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryMetadataObjectTypeObjectId: t.procedure
    .input(
      v.object({
        repository: v.string(),
        object_id: v.string(),
        type: v.picklist(['range', 'meta_range']),
        presign: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryMetadataMetaRangeMetaRange: t.procedure
    .input(v.object({ repository: v.string(), meta_range: v.string() }))
    .output(StorageURISchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryMetadataRangeRange: t.procedure
    .input(v.object({ repository: v.string(), range: v.string() }))
    .output(StorageURISchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryGcRulesSetAllowed: t.procedure
    .input(v.object({ repository: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryGcRules: t.procedure
    .input(v.object({ repository: v.string() }))
    .output(GarbageCollectionRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryGcRules: t.procedure
    .input(
      v.object({
        repository: v.string(),
        default_retention_days: v.pipe(v.number(), v.integer()),
        branches: v.array(GarbageCollectionRuleSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositoryGcRules: t.procedure
    .input(v.object({ repository: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryGcPrepareCommits: t.procedure
    .input(v.object({ repository: v.string() }))
    .output(GarbageCollectionPrepareResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryGcPrepareCommitsAsync: t.procedure
    .input(v.object({ repository: v.string() }))
    .output(TaskCreationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryGcPrepareCommitsStatus: t.procedure
    .input(v.object({ repository: v.string(), id: v.string() }))
    .output(PrepareGarbageCollectionCommitsStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryGcPrepareUncommited: t.procedure
    .input(v.object({ repository: v.string(), continuation_token: v.optional(v.string()) }))
    .output(PrepareGCUncommittedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryBranchProtectionSetAllowed: t.procedure
    .input(v.object({ repository: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryBranchProtection: t.procedure
    .input(v.object({ repository: v.string() }))
    .output(v.array(BranchProtectionRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchProtection: t.procedure
    .input(
      v.object({
        repository: v.string(),
        pattern: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('fnmatch pattern for the branch name, supporting * and ? wildcards'),
          v.metadata({ examples: ['stable_*'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositoryBranchProtection: t.procedure
    .input(v.object({ repository: v.string(), pattern: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryPulls: t.procedure
    .input(
      v.object({
        repository: v.string(),
        prefix: v.optional(v.string()),
        after: v.optional(v.string()),
        amount: v.optional(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(1000)), 100),
        status: v.pipe(
          v.optional(v.picklist(['open', 'closed', 'all']), 'all'),
          v.description('filter pull requests by status'),
        ),
      }),
    )
    .output(PullRequestsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryPulls: t.procedure
    .input(
      v.object({
        repository: v.string(),
        title: v.string(),
        description: v.optional(v.string()),
        source_branch: v.string(),
        destination_branch: v.string(),
      }),
    )
    .output(PullRequestCreationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryPullsPullRequest: t.procedure
    .input(v.object({ repository: v.string(), pull_request: v.string() }))
    .output(PullRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRepositoriesRepositoryPullsPullRequest: t.procedure
    .input(
      v.object({
        repository: v.string(),
        pull_request: v.string(),
        status: v.optional(v.picklist(['open', 'closed', 'merged'])),
        title: v.optional(v.string()),
        description: v.optional(
          v.pipe(v.string(), v.description('Absent when listing pull requests.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryPullsPullRequestMerge: t.procedure
    .input(v.object({ repository: v.string(), pull_request: v.string() }))
    .output(MergeResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

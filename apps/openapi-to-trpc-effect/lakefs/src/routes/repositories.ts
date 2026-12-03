import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prefix: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          amount: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RepositoryListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bare: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          name: Schema.String.check(Schema.isPattern(/^[a-z0-9][a-z0-9-]{2,62}$/)),
          storage_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Unique identifier of the underlying data store. *EXPERIMENTAL*',
            }),
          ),
          storage_namespace: Schema.String.check(
            Schema.isPattern(/^(s3|gs|https?|mem|local|transient):\/\/.*$/),
          ).annotate({
            description:
              'Filesystem URI to store the underlying data in (e.g. "s3://my-bucket/some/path/")',
            jsonSchemaExamples: ['s3://example-bucket/'],
          }),
          default_branch: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['main'] }),
          ),
          sample_data: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ jsonSchemaExamples: [true] }),
          read_only: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ jsonSchemaExamples: [true] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RepositorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepository: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })))
    .output(Schema.toStandardSchemaV1(RepositorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepository: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryMetadata: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })))
    .output(Schema.toStandardSchemaV1(RepositoryMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          metadata: Schema.Record(Schema.String, Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositoryMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          keys: Schema.Array(Schema.String.annotate({ description: 'metadata key' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositorySettingsGcRules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })))
    .output(Schema.toStandardSchemaV1(GarbageCollectionRulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositorySettingsGcRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          default_retention_days: Schema.Number.check(Schema.isInt()),
          branches: Schema.Array(GarbageCollectionRuleSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositorySettingsGcRules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositorySettingsBranchProtection: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(BranchProtectionRuleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositorySettingsBranchProtection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          body: Schema.Array(BranchProtectionRuleSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryRefsDump: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })))
    .output(Schema.toStandardSchemaV1(RefsDumpSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryRefsRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          commits_meta_range_id: Schema.String,
          tags_meta_range_id: Schema.String,
          branches_meta_range_id: Schema.String,
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryDump: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repository: Schema.String, task_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RepositoryDumpStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryDump: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })))
    .output(Schema.toStandardSchemaV1(TaskInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repository: Schema.String, task_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RepositoryRestoreStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryRestore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          commits_meta_range_id: Schema.String,
          tags_meta_range_id: Schema.String,
          branches_meta_range_id: Schema.String,
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          prefix: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          amount: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RefListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          id: Schema.String.annotate({ description: 'ID of tag to create' }),
          ref: Schema.String.annotate({ description: 'the commit to tag' }),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RefSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryTagsTag: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String, tag: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(RefSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositoryTagsTag: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          tag: Schema.String,
          force: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryBranches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          prefix: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          amount: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          show_hidden: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'When set - list all branches including hidden branches. *EXPERIMENTAL*',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RefListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          name: Schema.String,
          source: Schema.String,
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          hidden: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'When set, branch will not show up when listing branches by default. *EXPERIMENTAL*',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryRefsRefCommits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          ref: Schema.String,
          after: Schema.optionalKey(Schema.String),
          amount: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          objects: Schema.optionalKey(Schema.Array(Schema.String)),
          prefixes: Schema.optionalKey(Schema.Array(Schema.String)),
          limit: Schema.optionalKey(Schema.Boolean),
          first_parent: Schema.optionalKey(Schema.Boolean),
          since: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          stop_at: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommitListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchesBranchCommits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          branch: Schema.String,
          source_metarange: Schema.optionalKey(Schema.String),
          message: Schema.String,
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          date: Schema.optionalKey(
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
                  'set date to override creation date in the commit (Unix Epoch in seconds)',
              }),
          ),
          allow_empty: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'sets whether a commit can contain no changes' }),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommitSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryCommits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          commit_id: Schema.String.annotate({ description: 'id of the commit record' }),
          version: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1),
          ).annotate({ description: 'version of the commit record' }),
          committer: Schema.String.annotate({ description: 'committer of the commit record' }),
          message: Schema.String.annotate({ description: 'message of the commit record' }),
          metarange_id: Schema.String.annotate({
            description: 'metarange_id of the commit record',
          }),
          creation_date: Schema.Union([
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
            .annotate({ description: 'Unix Epoch in seconds' }),
          parents: Schema.Array(Schema.String).annotate({
            description: 'parents of the commit record',
          }),
          metadata: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'metadata of the commit record',
            }),
          ),
          generation: Schema.Union([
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
            .annotate({ description: 'generation of the commit record' }),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryBranchesBranch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repository: Schema.String, branch: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RefSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryBranchesBranch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          branch: Schema.String,
          type: Schema.Literals(['object', 'common_prefix', 'reset']).annotate({
            description: 'What to reset according to path.',
          }),
          path: Schema.optionalKey(Schema.String),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositoryBranchesBranch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          branch: Schema.String,
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryBranchesBranchHardReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          branch: Schema.String,
          ref: Schema.String,
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchesBranchRevert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          branch: Schema.String,
          ref: Schema.String.annotate({ description: 'the commit to revert, given by a ref' }),
          commit_overrides: Schema.optionalKey(CommitOverridesSchema),
          parent_number: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'when reverting a merge commit, the parent number (starting from 1) relative to which to perform the revert.',
          }),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          allow_empty: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'allow empty commit (revert without changes)' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchesBranchCherryPick: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          branch: Schema.String,
          ref: Schema.String.annotate({ description: 'the commit to cherry-pick, given by a ref' }),
          parent_number: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When cherry-picking a merge commit, the parent number (starting from 1) with which to perform the diff.\nThe default branch is parent 1.\n',
            }),
          ),
          commit_overrides: Schema.optionalKey(CommitOverridesSchema),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommitSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryRefsSourceRefMergeDestinationBranch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          sourceRef: Schema.String,
          destinationBranch: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FindMergeBaseResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryRefsSourceRefMergeDestinationBranch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          sourceRef: Schema.String,
          destinationBranch: Schema.String,
          message: Schema.optionalKey(Schema.String),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          strategy: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "In case of a merge conflict, this option will force the merge process to automatically favor changes from the dest branch ('dest-wins') or from the source branch('source-wins'). In case no selection is made, the merge process will fail in case of a conflict",
            }),
          ),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Allow merge into a read-only branch or into a branch with the same content',
          }),
          allow_empty: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Allow merge when the branches have the same content' }),
          squash_merge: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              "If set, set only the destination branch as a parent, which \"squashes\" the merge to\nappear as a single commit on the destination branch.  The source commit is no longer\na part of the merge commit; consider adding it to the 'metadata' or 'message'\nfields.  This behaves like a GitHub or GitLab \"squash merge\", or in Git terms 'git\nmerge --squash; git commit ...'.\n",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MergeResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryBranchesBranchDiff: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String),
          amount: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          prefix: Schema.optionalKey(Schema.String),
          delimiter: Schema.optionalKey(Schema.String),
          repository: Schema.String,
          branch: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DiffListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryRefsLeftRefDiffRightRef: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          leftRef: Schema.String,
          rightRef: Schema.String,
          after: Schema.optionalKey(Schema.String),
          amount: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          prefix: Schema.optionalKey(Schema.String),
          delimiter: Schema.optionalKey(Schema.String),
          type: Schema.Literals(['two_dot', 'three_dot']).pipe(
            Schema.withDecodingDefault(Effect.succeed('three_dot')),
          ),
          include_right_stats: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DiffListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryCommitsCommitId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repository: Schema.String, commitId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommitSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryRefsRefObjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          ref: Schema.String,
          path: Schema.String,
          presign: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headRepositoriesRepositoryRefsRefObjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repository: Schema.String, ref: Schema.String, path: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchesBranchStagingPmpu: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          branch: Schema.String,
          path: Schema.String,
          parts: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PresignMultipartUploadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryBranchesBranchStagingPmpuUploadId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          branch: Schema.String,
          uploadId: Schema.String,
          path: Schema.String,
          physical_address: Schema.String,
          parts: Schema.Array(UploadPartSchema).annotate({
            description: 'List of uploaded parts, should be ordered by ascending part number',
          }),
          user_metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          content_type: Schema.optionalKey(
            Schema.String.annotate({ description: 'Object media type' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectStatsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositoryBranchesBranchStagingPmpuUploadId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          branch: Schema.String,
          uploadId: Schema.String,
          path: Schema.String,
          physical_address: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          branch: Schema.String,
          uploadId: Schema.String,
          path: Schema.String,
          partNumber: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ),
          physical_address: Schema.String.annotate({
            description:
              'The physical address (of the entire intended object) returned from\ncreatePresignMultipartUpload.\n',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UploadToSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryBranchesBranchStagingPmpuUploadIdPartsPartNumberCopy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          branch: Schema.String,
          uploadId: Schema.String,
          path: Schema.String,
          partNumber: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(10000),
          ),
          body: UploadPartCopyFromSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryBranchesBranchStagingBacking: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          branch: Schema.String,
          path: Schema.String,
          presign: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StagingLocationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryBranchesBranchStagingBacking: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          branch: Schema.String,
          path: Schema.String,
          staging: StagingLocationSchema,
          checksum: Schema.String.annotate({
            description: 'unique identifier of object content on backing store (typically ETag)',
          }),
          size_bytes: Schema.Union([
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
          user_metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          content_type: Schema.optionalKey(
            Schema.String.annotate({ description: 'Object media type' }),
          ),
          mtime: Schema.optionalKey(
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
              .annotate({ description: 'Unix Epoch in seconds.  May be ignored by server.' }),
          ),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectStatsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryBranchesBranchImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repository: Schema.String, branch: Schema.String, id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImportStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchesBranchImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          branch: Schema.String,
          paths: Schema.Array(ImportLocationSchema),
          commit: CommitCreationSchema,
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImportCreationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositoryBranchesBranchImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repository: Schema.String, branch: Schema.String, id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryBranchesBranchObjectsStageAllowed: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repository: Schema.String, branch: Schema.String, path: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryBranchesBranchObjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          branch: Schema.String,
          path: Schema.String,
          physical_address: Schema.String,
          checksum: Schema.String,
          size_bytes: Schema.Union([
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
          mtime: Schema.optionalKey(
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
              .annotate({ description: 'Unix Epoch in seconds' }),
          ),
          metadata: Schema.optionalKey(ObjectUserMetadataSchema),
          content_type: Schema.optionalKey(
            Schema.String.annotate({ description: 'Object media type' }),
          ),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectStatsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchesBranchObjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          branch: Schema.String,
          path: Schema.String,
          storageClass: Schema.optionalKey(Schema.String),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectStatsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositoryBranchesBranchObjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          branch: Schema.String,
          path: Schema.String,
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          no_tombstone: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchesBranchObjectsDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          branch: Schema.String,
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          no_tombstone: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          paths: Schema.Array(Schema.String.annotate({ description: 'Object path' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectErrorListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchesBranchObjectsCopy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          branch: Schema.String,
          dest_path: Schema.String,
          src_path: Schema.String.annotate({
            description: 'path of the copied object relative to the ref',
          }),
          src_ref: Schema.optionalKey(
            Schema.String.annotate({
              description: 'a reference, if empty uses the provided branch as ref',
            }),
          ),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          shallow: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Create a shallow copy of the object (without copying the actual data). At the moment shallow copy only works for same repository and branch. \nPlease note that shallow copied objects might be in contention with garbage collection and branch retention policies - use with caution.\n',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectStatsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryRefsRefObjectsStat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          ref: Schema.String,
          path: Schema.String,
          user_metadata: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          presign: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectStatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryBranchesBranchObjectsStatUserMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          branch: Schema.String,
          path: Schema.String,
          set: ObjectUserMetadataSchema.annotate({ description: 'Set this object user metadata' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryRefsRefObjectsUnderlyingProperties: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repository: Schema.String, ref: Schema.String, path: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnderlyingObjectPropertiesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryRefsRefObjectsLs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          ref: Schema.String,
          user_metadata: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          presign: Schema.optionalKey(Schema.Boolean),
          after: Schema.optionalKey(Schema.String),
          amount: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          delimiter: Schema.optionalKey(Schema.String),
          prefix: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectStatsListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryRefsBranchSymlink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          branch: Schema.String,
          location: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StorageURISchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryActionsRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          after: Schema.optionalKey(Schema.String),
          amount: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          branch: Schema.optionalKey(Schema.String),
          commit: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionRunListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryActionsRunsRunId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repository: Schema.String, run_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionRunSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryActionsRunsRunIdHooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          run_id: Schema.String,
          after: Schema.optionalKey(Schema.String),
          amount: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HookRunListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryActionsRunsRunIdHooksHookRunIdOutput: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          run_id: Schema.String,
          hook_run_id: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryMetadataObjectTypeObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          object_id: Schema.String,
          type: Schema.Literals(['range', 'meta_range']),
          presign: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryMetadataMetaRangeMetaRange: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repository: Schema.String, meta_range: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StorageURISchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryMetadataRangeRange: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String, range: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(StorageURISchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryGcRulesSetAllowed: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryGcRules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })))
    .output(Schema.toStandardSchemaV1(GarbageCollectionRulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryGcRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          default_retention_days: Schema.Number.check(Schema.isInt()),
          branches: Schema.Array(GarbageCollectionRuleSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositoryGcRules: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryGcPrepareCommits: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })))
    .output(Schema.toStandardSchemaV1(GarbageCollectionPrepareResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryGcPrepareCommitsAsync: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })))
    .output(Schema.toStandardSchemaV1(TaskCreationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryGcPrepareCommitsStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String, id: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(PrepareGarbageCollectionCommitsStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryGcPrepareUncommited: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          continuation_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PrepareGCUncommittedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryBranchProtectionSetAllowed: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryBranchProtection: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ repository: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(BranchProtectionRuleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryBranchProtection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          pattern: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description: 'fnmatch pattern for the branch name, supporting * and ? wildcards',
            jsonSchemaExamples: ['stable_*'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRepositoriesRepositoryBranchProtection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repository: Schema.String, pattern: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryPulls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          prefix: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
          amount: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          status: Schema.Literals(['open', 'closed', 'all'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('all')))
            .annotate({ description: 'filter pull requests by status' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PullRequestsListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRepositoriesRepositoryPulls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          title: Schema.String,
          description: Schema.optionalKey(Schema.String),
          source_branch: Schema.String,
          destination_branch: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PullRequestCreationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRepositoriesRepositoryPullsPullRequest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repository: Schema.String, pull_request: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PullRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRepositoriesRepositoryPullsPullRequest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          pull_request: Schema.String,
          status: Schema.optionalKey(Schema.Literals(['open', 'closed', 'merged'])),
          title: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Absent when listing pull requests.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRepositoriesRepositoryPullsPullRequestMerge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ repository: Schema.String, pull_request: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MergeResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

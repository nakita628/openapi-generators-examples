import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CommitNameSchema,
  ConflictDetailLevelTypeEnumSchema,
  ConflictResolutionStrategyTypeEnumSchema,
  GetMergeConflictsOutputSchema,
  MergeOptionTypeEnumSchema,
  RepositoryNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetMergeConflictsRouter = t.router({
  postXAmzTargetCodeCommit20150413GetMergeConflicts: t.procedure
    .input(
      z.object({
        maxConflictFiles: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        repositoryName: z.intersection(
          RepositoryNameSchema,
          z
            .any()
            .meta({
              description: 'The name of the repository where the pull request was created.',
            }),
        ),
        destinationCommitSpecifier: z.intersection(
          CommitNameSchema,
          z
            .any()
            .meta({
              description:
                'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
            }),
        ),
        sourceCommitSpecifier: z.intersection(
          CommitNameSchema,
          z
            .any()
            .meta({
              description:
                'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
            }),
        ),
        mergeOption: z.intersection(
          MergeOptionTypeEnumSchema,
          z
            .any()
            .meta({
              description: 'The merge option or strategy you want to use to merge the code. ',
            }),
        ),
        conflictDetailLevel: z
          .intersection(
            ConflictDetailLevelTypeEnumSchema,
            z
              .any()
              .meta({
                description:
                  'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
              }),
          )
          .exactOptional(),
        conflictResolutionStrategy: z
          .intersection(
            ConflictResolutionStrategyTypeEnumSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetMergeConflictsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

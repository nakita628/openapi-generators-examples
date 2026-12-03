import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CommitNameSchema,
  ConflictDetailLevelTypeEnumSchema,
  ConflictResolutionStrategyTypeEnumSchema,
  DescribeMergeConflictsOutputSchema,
  MergeOptionTypeEnumSchema,
  PathSchema,
  RepositoryNameSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413DescribeMergeConflicts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.DescribeMergeConflicts',
    description:
      'Returns information about one or more merge conflicts in the attempted merge of two commit specifiers using the squash or three-way merge strategy. If the merge option for the attempted merge is specified as FAST_FORWARD_MERGE, an exception is thrown.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxMergeHunks: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the repository where you want to get information about a merge conflict.',
          ),
        ),
      ]),
      destinationCommitSpecifier: v.intersect([
        CommitNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
          ),
        ),
      ]),
      sourceCommitSpecifier: v.intersect([
        CommitNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
          ),
        ),
      ]),
      mergeOption: v.intersect([
        MergeOptionTypeEnumSchema,
        v.pipe(
          v.any(),
          v.description('The merge option or strategy you want to use to merge the code.'),
        ),
      ]),
      filePath: v.intersect([
        PathSchema,
        v.pipe(
          v.any(),
          v.description('The path of the target files used to describe the conflicts. '),
        ),
      ]),
      conflictDetailLevel: v.optional(
        v.intersect([
          ConflictDetailLevelTypeEnumSchema,
          v.pipe(
            v.any(),
            v.description(
              'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
            ),
          ),
        ]),
      ),
      conflictResolutionStrategy: v.optional(
        v.intersect([
          ConflictResolutionStrategyTypeEnumSchema,
          v.pipe(
            v.any(),
            v.description(
              'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeMergeConflictsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

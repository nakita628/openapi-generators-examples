import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxMergeHunks?': type('string'),
      'nextToken?': type('string'),
      repositoryName: type(RepositoryNameSchema).and(
        type('unknown').describe(
          'The name of the repository where you want to get information about a merge conflict.',
        ),
      ),
      destinationCommitSpecifier: type(CommitNameSchema).and(
        type('unknown').describe(
          'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        ),
      ),
      sourceCommitSpecifier: type(CommitNameSchema).and(
        type('unknown').describe(
          'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, a branch name or a full commit ID).',
        ),
      ),
      mergeOption: type(MergeOptionTypeEnumSchema).and(
        type('unknown').describe('The merge option or strategy you want to use to merge the code.'),
      ),
      filePath: type(PathSchema).and(
        type('unknown').describe('The path of the target files used to describe the conflicts. '),
      ),
      'conflictDetailLevel?': type(ConflictDetailLevelTypeEnumSchema).and(
        type('unknown').describe(
          'The level of conflict detail to use. If unspecified, the default FILE_LEVEL is used, which returns a not-mergeable result if the same file has differences in both branches. If LINE_LEVEL is specified, a conflict is considered not mergeable if the same file in both branches has differences on the same line.',
        ),
      ),
      'conflictResolutionStrategy?': type(ConflictResolutionStrategyTypeEnumSchema).and(
        type('unknown').describe(
          'Specifies which branch to use when resolving conflicts, or whether to attempt automatically merging two versions of a file. The default is NONE, which requires any conflicts to be resolved manually before the merge operation is successful.',
        ),
      ),
    }),
  )
  .output(DescribeMergeConflictsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CommitNameSchema,
  ConflictDetailLevelTypeEnumSchema,
  ConflictResolutionStrategyTypeEnumSchema,
  GetMergeConflictsOutputSchema,
  MergeOptionTypeEnumSchema,
  RepositoryNameSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413GetMergeConflicts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.GetMergeConflicts',
    description:
      'Returns information about merge conflicts between the before and after commit IDs for a pull request in a repository.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxConflictFiles?': type('string'),
      'nextToken?': type('string'),
      repositoryName: type(RepositoryNameSchema).and(
        type('unknown').describe('The name of the repository where the pull request was created.'),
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
        type('unknown').describe(
          'The merge option or strategy you want to use to merge the code. ',
        ),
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
  .output(GetMergeConflictsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

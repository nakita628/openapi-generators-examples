import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxConflictFiles: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the repository where the pull request was created.'),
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
          v.description('The merge option or strategy you want to use to merge the code. '),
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
  .output(GetMergeConflictsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CommitNameSchema,
  GetDifferencesOutputSchema,
  PathSchema,
  RepositoryNameSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413GetDifferences = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.GetDifferences',
    description:
      'Returns information about the differences in a valid commit specifier (such as a branch, tag, HEAD, commit ID, or other fully qualified reference). Results can be limited to a specified path.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      repositoryName: type(RepositoryNameSchema).and(
        type('unknown').describe('The name of the repository where you want to get differences.'),
      ),
      'beforeCommitSpecifier?': type(CommitNameSchema).and(
        type('unknown').describe(
          'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, the full commit ID). Optional. If not specified, all changes before the <code>afterCommitSpecifier</code> value are shown. If you do not use <code>beforeCommitSpecifier</code> in your request, consider limiting the results with <code>maxResults</code>.',
        ),
      ),
      afterCommitSpecifier: type(CommitNameSchema).and(
        type('unknown').describe(
          'The branch, tag, HEAD, or other fully qualified reference used to identify a commit.',
        ),
      ),
      'beforePath?': type(PathSchema).and(
        type('unknown').describe(
          'The file path in which to check for differences. Limits the results to this path. Can also be used to specify the previous name of a directory or folder. If <code>beforePath</code> and <code>afterPath</code> are not specified, differences are shown for all paths.',
        ),
      ),
      'afterPath?': type(PathSchema).and(
        type('unknown').describe(
          'The file path in which to check differences. Limits the results to this path. Can also be used to specify the changed name of a directory or folder, if it has changed. If not specified, differences are shown for all paths.',
        ),
      ),
    }),
  )
  .output(GetDifferencesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

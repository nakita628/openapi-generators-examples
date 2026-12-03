import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      repositoryName: z.intersection(
        RepositoryNameSchema,
        z
          .any()
          .meta({ description: 'The name of the repository where you want to get differences.' }),
      ),
      beforeCommitSpecifier: z
        .intersection(
          CommitNameSchema,
          z
            .any()
            .meta({
              description:
                'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, the full commit ID). Optional. If not specified, all changes before the <code>afterCommitSpecifier</code> value are shown. If you do not use <code>beforeCommitSpecifier</code> in your request, consider limiting the results with <code>maxResults</code>.',
            }),
        )
        .exactOptional(),
      afterCommitSpecifier: z.intersection(
        CommitNameSchema,
        z
          .any()
          .meta({
            description:
              'The branch, tag, HEAD, or other fully qualified reference used to identify a commit.',
          }),
      ),
      beforePath: z
        .intersection(
          PathSchema,
          z
            .any()
            .meta({
              description:
                'The file path in which to check for differences. Limits the results to this path. Can also be used to specify the previous name of a directory or folder. If <code>beforePath</code> and <code>afterPath</code> are not specified, differences are shown for all paths.',
            }),
        )
        .exactOptional(),
      afterPath: z
        .intersection(
          PathSchema,
          z
            .any()
            .meta({
              description:
                'The file path in which to check differences. Limits the results to this path. Can also be used to specify the changed name of a directory or folder, if it has changed. If not specified, differences are shown for all paths.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(GetDifferencesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

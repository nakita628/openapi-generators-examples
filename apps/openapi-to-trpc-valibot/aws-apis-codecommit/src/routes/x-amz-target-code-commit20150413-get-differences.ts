import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CommitNameSchema,
  GetDifferencesOutputSchema,
  PathSchema,
  RepositoryNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetDifferencesRouter = t.router({
  postXAmzTargetCodeCommit20150413GetDifferences: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        repositoryName: v.intersect([
          RepositoryNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the repository where you want to get differences.'),
          ),
        ]),
        beforeCommitSpecifier: v.optional(
          v.intersect([
            CommitNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'The branch, tag, HEAD, or other fully qualified reference used to identify a commit (for example, the full commit ID). Optional. If not specified, all changes before the <code>afterCommitSpecifier</code> value are shown. If you do not use <code>beforeCommitSpecifier</code> in your request, consider limiting the results with <code>maxResults</code>.',
              ),
            ),
          ]),
        ),
        afterCommitSpecifier: v.intersect([
          CommitNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The branch, tag, HEAD, or other fully qualified reference used to identify a commit.',
            ),
          ),
        ]),
        beforePath: v.optional(
          v.intersect([
            PathSchema,
            v.pipe(
              v.any(),
              v.description(
                'The file path in which to check for differences. Limits the results to this path. Can also be used to specify the previous name of a directory or folder. If <code>beforePath</code> and <code>afterPath</code> are not specified, differences are shown for all paths.',
              ),
            ),
          ]),
        ),
        afterPath: v.optional(
          v.intersect([
            PathSchema,
            v.pipe(
              v.any(),
              v.description(
                'The file path in which to check differences. Limits the results to this path. Can also be used to specify the changed name of a directory or folder, if it has changed. If not specified, differences are shown for all paths.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(GetDifferencesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

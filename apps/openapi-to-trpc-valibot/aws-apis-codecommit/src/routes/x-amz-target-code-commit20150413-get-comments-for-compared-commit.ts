import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CommitIdSchema,
  GetCommentsForComparedCommitOutputSchema,
  RepositoryNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetCommentsForComparedCommitRouter = t.router({
  postXAmzTargetCodeCommit20150413GetCommentsForComparedCommit: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        repositoryName: v.intersect([
          RepositoryNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the repository where you want to compare commits.'),
          ),
        ]),
        beforeCommitId: v.optional(
          v.intersect([
            CommitIdSchema,
            v.pipe(
              v.any(),
              v.description(
                'To establish the directionality of the comparison, the full commit ID of the before commit.',
              ),
            ),
          ]),
        ),
        afterCommitId: v.intersect([
          CommitIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'To establish the directionality of the comparison, the full commit ID of the after commit.',
            ),
          ),
        ]),
      }),
    )
    .output(GetCommentsForComparedCommitOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

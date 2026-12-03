import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CommitIdSchema,
  GetCommentsForComparedCommitOutputSchema,
  RepositoryNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeCommit20150413GetCommentsForComparedCommitRouter = t.router({
  postXAmzTargetCodeCommit20150413GetCommentsForComparedCommit: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        repositoryName: z.intersection(
          RepositoryNameSchema,
          z
            .any()
            .meta({ description: 'The name of the repository where you want to compare commits.' }),
        ),
        beforeCommitId: z
          .intersection(
            CommitIdSchema,
            z
              .any()
              .meta({
                description:
                  'To establish the directionality of the comparison, the full commit ID of the before commit.',
              }),
          )
          .exactOptional(),
        afterCommitId: z.intersection(
          CommitIdSchema,
          z
            .any()
            .meta({
              description:
                'To establish the directionality of the comparison, the full commit ID of the after commit.',
            }),
        ),
      }),
    )
    .output(GetCommentsForComparedCommitOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

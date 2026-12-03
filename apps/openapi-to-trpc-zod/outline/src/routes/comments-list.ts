import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CommentSchema, PaginationSchema, PolicySchema, SortingSchema } from '../components'

const t = initTRPC.create()

export const commentsListRouter = t.router({
  postCommentsList: t.procedure
    .input(
      z.intersection(
        z.intersection(PaginationSchema, SortingSchema),
        z.object({
          documentId: z
            .uuid()
            .meta({ description: 'Filter to a specific document' })
            .exactOptional(),
          collectionId: z
            .uuid()
            .meta({ description: 'Filter to a specific collection' })
            .exactOptional(),
          includeAnchorText: z
            .boolean()
            .meta({
              description:
                'Include the document text that the comment is anchored to, if any, in the response.',
            })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(CommentSchema).exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CommentSchema, PaginationSchema, PolicySchema, SortingSchema } from '../components'

const t = initTRPC.create()

export const commentsListRouter = t.router({
  postCommentsList: t.procedure
    .input(
      v.intersect([
        PaginationSchema,
        SortingSchema,
        v.partial(
          v.object({
            documentId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Filter to a specific document'),
            ),
            collectionId: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('Filter to a specific collection'),
            ),
            includeAnchorText: v.pipe(
              v.boolean(),
              v.description(
                'Include the document text that the comment is anchored to, if any, in the response.',
              ),
            ),
          }),
        ),
      ]),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(CommentSchema),
          policies: v.array(PolicySchema),
          pagination: PaginationSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

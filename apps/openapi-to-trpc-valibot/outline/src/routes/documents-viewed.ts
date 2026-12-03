import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DocumentSchema, PaginationSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const documentsViewedRouter = t.router({
  postDocumentsViewed: t.procedure
    .input(
      v.intersect([
        PaginationSchema,
        v.object({
          sort: v.pipe(
            v.optional(v.picklist(['updatedAt', 'createdAt']), 'updatedAt'),
            v.description(
              'The field to sort by. Note that sorting is by a column of the view record, not the document itself.',
            ),
          ),
          direction: v.pipe(
            v.optional(v.picklist(['ASC', 'DESC']), 'DESC'),
            v.metadata({ examples: ['DESC'] }),
          ),
        }),
      ]),
    )
    .output(
      v.partial(
        v.object({
          data: v.array(DocumentSchema),
          policies: v.array(PolicySchema),
          pagination: PaginationSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

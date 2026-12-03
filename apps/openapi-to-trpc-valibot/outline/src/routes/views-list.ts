import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PaginationSchema, ViewSchema } from '../components'

const t = initTRPC.create()

export const viewsListRouter = t.router({
  postViewsList: t.procedure
    .input(
      v.intersect([
        PaginationSchema,
        v.object({
          documentId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The document ID to retrieve views for'),
          ),
          includeSuspended: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Whether to include views from suspended users'),
          ),
        }),
      ]),
    )
    .output(v.partial(v.object({ data: v.array(ViewSchema), pagination: PaginationSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

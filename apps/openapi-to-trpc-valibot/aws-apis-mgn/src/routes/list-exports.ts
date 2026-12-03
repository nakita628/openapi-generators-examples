import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListExportsRequestFiltersExportIDsSchema, ListExportsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListExportsRouter = t.router({
  postListExports: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          filters: v.pipe(
            v.partial(
              v.object({
                exportIDs: v.intersect([
                  ListExportsRequestFiltersExportIDsSchema,
                  v.pipe(v.any(), v.description('List exports request filters export ids.')),
                ]),
              }),
            ),
            v.description('List exports request filters.'),
          ),
        }),
      ),
    )
    .output(ListExportsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

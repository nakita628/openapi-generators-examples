import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ImportIDsFilterSchema, ListImportsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListImportsRouter = t.router({
  postListImports: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          filters: v.pipe(
            v.partial(
              v.object({
                importIDs: v.intersect([
                  ImportIDsFilterSchema,
                  v.pipe(v.any(), v.description('List imports request filters import IDs.')),
                ]),
              }),
            ),
            v.description('List imports request filters.'),
          ),
        }),
      ),
    )
    .output(ListImportsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

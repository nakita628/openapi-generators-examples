import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LFTagSchema, SearchTablesByLFTagsResponseSchema } from '../components'

const t = initTRPC.create()

export const SearchTablesByLFTagsRouter = t.router({
  postSearchTablesByLFTags: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        CatalogId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The identifier for the Data Catalog. By default, the account ID. The Data Catalog is the persistent metadata store. It contains database definitions, table definitions, and other control information to manage your Lake Formation environment. ',
            ),
          ),
        ),
        Expression: v.pipe(
          v.array(LFTagSchema),
          v.description(
            'A list of conditions (<code>LFTag</code> structures) to search for in table resources.',
          ),
        ),
      }),
    )
    .output(SearchTablesByLFTagsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
